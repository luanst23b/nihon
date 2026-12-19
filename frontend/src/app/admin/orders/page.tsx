"use client";

import { useSession } from "next-auth/react";
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Landmark, XCircle } from "lucide-react";
import { apiGet, apiPatch } from "@/lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { SubscriptionOrder } from "@/types";
import { cn } from "@/lib/utils";

export default function AdminOrdersPage() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "PENDING" | "ACTIVE" | "CANCELLED"
  >("ALL");
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const { data: billingConfigRes } = useQuery({
    queryKey: ["billing-config"],
    queryFn: () =>
      apiGet<{
        paymentBank?: {
          bankCode: string;
          bankName: string;
          accountNo: string;
          accountName: string;
        };
      }>("/billing/config"),
  });
  const paymentBank = billingConfigRes?.data?.paymentBank ?? {
    bankCode: "MB",
    bankName: "Ngân hàng cấu hình",
    accountNo: "Đang cập nhật",
    accountName: "HARU JAPANESE PRO",
  };

  const { data, isLoading } = useQuery({
    queryKey: ["admin-orders", session?.accessToken],
    queryFn: () =>
      apiGet<SubscriptionOrder[]>("/admin/orders", session?.accessToken),
    enabled: Boolean(session?.accessToken),
  });

  const approveMutation = useMutation({
    mutationFn: (id: string) =>
      apiPatch(`/admin/orders/${id}/approve`, {}, session?.accessToken),
    onSuccess: () => {
      setActionMsg("Đã xác nhận nhận tiền & kích hoạt Haru Pro cho học viên!");
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: (id: string) =>
      apiPatch(
        `/admin/orders/${id}/reject`,
        {
          reason: `Admin đối soát ${paymentBank.bankName} ${paymentBank.accountNo} chưa thấy tiền về`,
        },
        session?.accessToken,
      ),
    onSuccess: () => {
      setActionMsg("Đã hủy đơn hàng chưa thanh toán.");
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
    },
  });

  const orders = useMemo(() => data?.data ?? [], [data?.data]);
  const filteredOrders = useMemo(
    () =>
      statusFilter === "ALL"
        ? orders
        : orders.filter((o) => o.status === statusFilter),
    [orders, statusFilter],
  );

  const pendingCount = orders.filter((o) => o.status === "PENDING").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1c241e]">
            Đối soát & Duyệt đơn Haru Pro
          </h1>
          <p className="text-sm text-[#666e67]">
            Kiểm tra biến động số dư tài khoản nhận tiền trước khi bấm duyệt
            nâng cấp Pro cho học viên.
          </p>
        </div>
        <Badge variant="warning">Chờ đối soát: {pendingCount} đơn</Badge>
      </div>

      <Card className="border-[#d6e2d3] bg-[#e9f0e7]/65">
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4 text-xs">
          <div className="flex items-center gap-2.5">
            <Landmark className="h-5 w-5 text-[#2b5d44]" />
            <div>
              <div className="font-bold text-[#1c241e]">
                Tài khoản nhận tiền: {paymentBank.bankName} ·{" "}
                <span className="font-mono text-sm text-[#2b5d44]">
                  {paymentBank.accountNo}
                </span>
              </div>
              <div className="text-[#526053]">
                Chỉ bấm &ldquo;Đã nhận tiền → Duyệt Pro&rdquo; sau khi đối chiếu
                đúng mã chuyển khoản (NIHON-...) và số tiền trên ứng dụng ngân hàng.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {actionMsg && (
        <div className="rounded-xl border border-[#cfe0cb] bg-[#e9f0e7] px-4 py-2.5 text-xs font-semibold text-[#2b5d44]">
          {actionMsg}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "ALL", label: `Tất cả (${orders.length})` },
            { id: "PENDING", label: `Chờ xác nhận (${pendingCount})` },
            {
              id: "ACTIVE",
              label: `Đã kích hoạt (${orders.filter((o) => o.status === "ACTIVE").length})`,
            },
            {
              id: "CANCELLED",
              label: `Đã hủy (${orders.filter((o) => o.status === "CANCELLED").length})`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setStatusFilter(tab.id)}
            className={cn(
              "rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer",
              statusFilter === tab.id
                ? "bg-[#2b5d44] text-white"
                : "border border-[#e6e4db] bg-white text-[#586059]",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <Card>
        <CardContent className="overflow-x-auto p-5">
          {isLoading ? (
            <p className="text-sm text-[#666e67]">Đang tải...</p>
          ) : filteredOrders.length === 0 ? (
            <p className="text-sm text-[#666e67]">Không có đơn hàng nào.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#e6e4db] text-[10px] font-bold tracking-wider text-[#7a827b] uppercase">
                  <th className="py-2 pr-3">Học viên</th>
                  <th className="py-2 pr-3">Gói & Số tiền</th>
                  <th className="py-2 pr-3">Mã CK & Ghi chú</th>
                  <th className="py-2 pr-3">Trạng thái</th>
                  <th className="py-2 text-right">Xác nhận nhận tiền</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efede6]">
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-[#fbfaf7]">
                    <td className="py-3 pr-3">
                      <div className="font-semibold text-[#1c241e]">
                        {o.user?.name || "Học viên"}
                      </div>
                      <div className="text-xs text-[#666e67]">
                        {o.user?.email}
                      </div>
                    </td>
                    <td className="py-3 pr-3">
                      <div className="font-semibold text-[#1c241e]">
                        {o.planCode}
                      </div>
                      <div className="text-xs font-bold text-[#2b5d44]">
                        {new Intl.NumberFormat("vi-VN").format(o.amountVnd)}đ
                      </div>
                    </td>
                    <td className="py-3 pr-3">
                      <span className="rounded bg-[#f5efe0] px-2 py-0.5 font-mono text-xs font-bold text-[#9b7022]">
                        {o.transferCode}
                      </span>
                      {o.note && (
                        <div className="mt-1 max-w-xs text-xs text-[#526053]">
                          {o.note}
                        </div>
                      )}
                    </td>
                    <td className="py-3 pr-3">
                      <Badge
                        variant={
                          o.status === "ACTIVE"
                            ? "primary"
                            : o.status === "CANCELLED"
                              ? "default"
                              : "warning"
                        }
                      >
                        {o.status === "ACTIVE"
                          ? "ĐÃ NHẬN TIỀN"
                          : o.status === "CANCELLED"
                            ? "ĐÃ HỦY"
                            : "CHỜ ĐỐI SOÁT"}
                      </Badge>
                    </td>
                    <td className="py-3 text-right">
                      {o.status === "PENDING" ? (
                        <div className="flex flex-wrap justify-end gap-1.5">
                          <Button
                            size="sm"
                            disabled={
                              approveMutation.isPending ||
                              rejectMutation.isPending
                            }
                            onClick={() => approveMutation.mutate(o.id)}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Đã nhận tiền → Duyệt Pro
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={
                              approveMutation.isPending ||
                              rejectMutation.isPending
                            }
                            onClick={() => rejectMutation.mutate(o.id)}
                          >
                            <XCircle className="h-3.5 w-3.5 text-red-600" />
                            Chưa nhận / Hủy
                          </Button>
                        </div>
                      ) : o.status === "ACTIVE" ? (
                        <span className="text-xs font-semibold text-[#2b5d44]">
                          Đã kích hoạt Pro
                        </span>
                      ) : (
                        <span className="text-xs text-[#7a827b]">Đã hủy</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
