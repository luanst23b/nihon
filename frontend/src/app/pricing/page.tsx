"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Crown,
  FileCheck2,
  QrCode,
  Scale,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import { apiGet, apiPost } from "@/lib/api-client";
import { HARU_STATS } from "@/lib/curriculum-meta";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { Tilt3DCard } from "@/components/japanese/Interactive3D";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { ProPlanOption, SubscriptionOrder } from "@/types";

interface CheckoutResult {
  order: SubscriptionOrder;
  paymentInfo: {
    bankName: string;
    accountNo: string;
    accountName: string;
    amountVnd: number;
    transferContent: string;
    qrImageUrl: string;
  };
}

const PLAN_SUMMARY: Record<
  ProPlanOption["code"],
  { title: string; durationLabel: string; fallbackPrice: number }
> = {
  PRO_MONTHLY: {
    title: "Haru Pro 1 Tháng",
    durationLabel: "30 ngày kể từ lúc kích hoạt",
    fallbackPrice: 99000,
  },
  PRO_YEARLY: {
    title: "Haru Pro 1 Năm",
    durationLabel: "365 ngày kể từ lúc kích hoạt",
    fallbackPrice: 799000,
  },
  PRO_LIFETIME: {
    title: "Haru Pro Trọn Đời",
    durationLabel: "Sử dụng vĩnh viễn không giới hạn thời gian",
    fallbackPrice: 1490000,
  },
};

export default function PricingPage() {
  const { data: session, update } = useSession();
  const queryClient = useQueryClient();

  const [pendingPlanConfirm, setPendingPlanConfirm] = useState<
    ProPlanOption["code"] | null
  >(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [checkoutData, setCheckoutData] = useState<CheckoutResult | null>(null);
  const [senderNote, setSenderNote] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const activePendingOrderIdsRef = useRef<Set<string>>(new Set());
  const checkoutOrderIdRef = useRef<string | null>(null);

  const { data: billingConfigRes } = useQuery({
    queryKey: ["billing-config"],
    queryFn: () =>
      apiGet<{ proPaymentsEnabled: boolean; freeAccessOpen: boolean }>(
        "/billing/config",
      ),
  });
  const proPaymentsEnabled =
    billingConfigRes?.data?.proPaymentsEnabled ?? false;

  const { data: plansRes } = useQuery({
    queryKey: ["billing-plans"],
    queryFn: () => apiGet<ProPlanOption[]>("/billing/plans"),
  });

  const { data: statusRes } = useQuery({
    queryKey: ["billing-status", session?.accessToken],
    queryFn: async () => {
      const res = await apiGet<{
        plan: "FREE" | "PRO";
        proExpiresAt: string | null;
        orders: SubscriptionOrder[];
      }>("/billing/status", session?.accessToken);

      const orders = res.data?.orders ?? [];
      const activeCheckoutId = checkoutOrderIdRef.current;
      const justActivatedOrder = orders.some(
        (o) =>
          o.status === "ACTIVE" &&
          (o.id === activeCheckoutId ||
            activePendingOrderIdsRef.current.has(o.id)),
      );
      const justUpgradedFromCheckout =
        Boolean(activeCheckoutId) && res.data?.plan === "PRO";

      if (justActivatedOrder || justUpgradedFromCheckout) {
        checkoutOrderIdRef.current = null;
        setCheckoutData(null);
        setInfoMsg(
          "Nâng cấp Pro thành công! Thanh toán đã được SePay xác nhận tự động — toàn bộ quyền lợi Haru Pro đã mở khóa.",
        );
        void update();
      }

      activePendingOrderIdsRef.current = new Set(
        orders.filter((o) => o.status === "PENDING").map((o) => o.id),
      );

      return res;
    },
    enabled: Boolean(session?.accessToken),
    refetchInterval: (query) => {
      const data = query.state.data?.data;
      const orders = data?.orders ?? [];
      const hasPending =
        orders.some((o) => o.status === "PENDING") ||
        Boolean(checkoutOrderIdRef.current);
      return hasPending ? 4_500 : false;
    },
  });

  useEffect(() => {
    if (statusRes?.data?.plan === "PRO" && session?.user?.plan !== "PRO") {
      void update();
    }
  }, [statusRes?.data?.plan, session?.user?.plan, update]);

  const checkoutMutation = useMutation({
    mutationFn: (planCode: ProPlanOption["code"]) =>
      apiPost<CheckoutResult>(
        "/billing/checkout",
        {
          planCode,
          paymentMethod: "VIETQR",
          acceptedTerms: true,
          termsVersion: "VN-2026",
        },
        session?.accessToken,
      ),
    onSuccess: (res) => {
      setErrorMsg(null);
      setPendingPlanConfirm(null);
      setTermsAccepted(false);
      setSenderNote("");
      checkoutOrderIdRef.current = res.data.order.id;
      activePendingOrderIdsRef.current.add(res.data.order.id);
      setCheckoutData(res.data);
      queryClient.invalidateQueries({ queryKey: ["billing-status"] });
    },
    onError: (err) => {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Không thể tạo đơn hàng lúc này. Vui lòng thử lại.",
      );
    },
  });

  const reportTransferMutation = useMutation({
    mutationFn: ({ orderId, note }: { orderId: string; note: string }) =>
      apiPost(
        `/billing/orders/${orderId}/report-transfer`,
        { senderNote: note || undefined },
        session?.accessToken,
      ),
    onSuccess: () => {
      checkoutOrderIdRef.current = null;
      setCheckoutData(null);
      setSenderNote("");
      setErrorMsg(null);
      setInfoMsg(
        "Đã ghi nhận thông báo chuyển khoản! Hệ thống đang đối soát giao dịch tự động mỗi vài giây.",
      );
      queryClient.invalidateQueries({ queryKey: ["billing-status"] });
    },
  });

  const cancelOrderMutation = useMutation({
    mutationFn: (orderId: string) =>
      apiPost(`/billing/orders/${orderId}/cancel`, {}, session?.accessToken),
    onSuccess: () => {
      checkoutOrderIdRef.current = null;
      setCheckoutData(null);
      setInfoMsg("Đã hủy đơn hàng đang chờ theo yêu cầu của bạn.");
      queryClient.invalidateQueries({ queryKey: ["billing-status"] });
    },
  });

  const copyText = async (label: string, val: string) => {
    await navigator.clipboard.writeText(val).catch(() => {});
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const plans = plansRes?.data ?? [];
  const monthlyPlan = plans.find((p) => p.code === "PRO_MONTHLY");
  const yearlyPlan = plans.find((p) => p.code === "PRO_YEARLY");
  const lifetimePlan = plans.find((p) => p.code === "PRO_LIFETIME");

  const billingStatus = statusRes?.data;
  const isPro =
    billingStatus?.plan === "PRO" || session?.user?.plan === "PRO";

  const formatVnd = (amount: number) =>
    new Intl.NumberFormat("vi-VN").format(amount) + "đ";

  const getPlanPrice = (code: ProPlanOption["code"]) => {
    const found = plans.find((p) => p.code === code);
    return found?.priceVnd ?? PLAN_SUMMARY[code].fallbackPrice;
  };

  const openConfirmStep = (planCode: ProPlanOption["code"]) => {
    if (!proPaymentsEnabled) return;
    setErrorMsg(null);
    setTermsAccepted(false);
    setPendingPlanConfirm(planCode);
  };

  const displayInfoMsg =
    infoMsg ||
    (statusRes?.data?.plan === "PRO" && session?.user?.plan !== "PRO"
      ? "Nâng cấp Pro thành công! Tài khoản của bạn đã lên Haru Pro."
      : null);

  return (
    <div className="space-y-8 pb-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6f7770]">
        <div className="flex items-center gap-2">
          <Link href="/dashboard" className="hover:text-[#1a231c]">
            Tài khoản
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#1a231c]">
            Nâng cấp Haru Pro
          </span>
        </div>
        <Link
          href="/terms"
          className="inline-flex items-center gap-1 font-semibold text-[#26563e] hover:underline"
        >
          <Scale className="h-3.5 w-3.5" />
          Điều khoản &amp; Pháp lý VN
        </Link>
      </div>

      {/* Signature Hero Banner */}
      <div className="relative overflow-hidden rounded-[28px] border border-[#25553d]/30 bg-gradient-to-br from-[#173928] via-[#23523a] to-[#2e674a] px-6 py-8 text-white shadow-[0_22px_50px_-24px_rgba(23,57,40,0.65)] sm:px-10 sm:py-10">
        <div className="haru-washi-dots pointer-events-none absolute inset-0 opacity-45" />
        <div className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#f0c774]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-emerald-300/15 blur-3xl" />

        <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-100 uppercase backdrop-blur-xs">
              <Crown className="h-3.5 w-3.5 text-[#f4cf88]" />
              Haru Pro · Đầu tư trọn lộ trình JLPT N5 → N1
            </div>
            <h1 className="text-2xl leading-[1.15] font-bold tracking-tight sm:text-4xl">
              Học trọn vẹn 80 bài N5 → N1.
              <br />
              <span className="text-[#cde6d4]">
                Thanh toán minh bạch, không phí ẩn.
              </span>
            </h1>
            <p className="max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
              Mở khóa toàn bộ lộ trình JLPT N5 → N1 ({HARU_STATS.lessons} bài),{" "}
              {HARU_STATS.exercisesFormatted}+ bài tập giải thích chi tiết,{" "}
              {HARU_STATS.tests} bộ đề thi và tính năng{" "}
              <strong>Đối thoại trực tiếp với Haru Sensei AI</strong>. Chỉ trả
              tiền 1 lần theo gói đã chọn — không tự động trừ tiền gia hạn.
            </p>
          </div>

          <div className="space-y-2.5 rounded-2xl border border-white/15 bg-white/10 p-4 text-xs text-white/95 backdrop-blur-sm lg:col-span-4 sm:text-sm">
            <div className="flex items-center gap-2.5 border-b border-white/15 pb-2.5">
              <HaruSticker id="maneki" size="sm" />
              <div className="text-xs font-bold text-[#f6deaa]">
                Quyền lợi đặc quyền Haru Pro
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[#9ce0b5]" />
              {HARU_STATS.lessons} bài học N5 → N1 · {HARU_STATS.vocabularyFormatted}+ từ · {HARU_STATS.kanjiFormatted} KanjiVG
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[#9ce0b5]" />
              Đối thoại giọng nói 1–1 cùng Haru AI 3D
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[#9ce0b5]" />
              {HARU_STATS.tests} đề thi JLPT N5–N1 &amp; SRS không giới hạn
            </div>
          </div>
        </div>
      </div>

      {!proPaymentsEnabled && (
        <div className="rounded-2xl border border-[#cfe0cb] bg-gradient-to-r from-[#eaf2e8] via-[#f7faf6] to-[#faf6eb] p-5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#26563e] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                Đang mở miễn phí toàn bộ N5 → N1
              </div>
              <h2 className="text-base font-bold text-[#1a231c]">
                Cổng thanh toán Haru Pro đang tạm hoãn
              </h2>
              <p className="max-w-2xl text-xs leading-relaxed text-[#526053]">
                Việc thu phí Haru Pro sẽ chỉ mở sau khi hoàn tất rà soát nghĩa vụ
                kinh doanh, thuế và thủ tục thương mại điện tử theo quy định. Hiện
                tại, mọi tài khoản đăng ký miễn phí đều được{" "}
                <strong>học trọn bộ 80 bài N5 → N1, làm bài tập và luyện Kanji miễn phí</strong>!
              </p>
            </div>
            <Link href="/courses">
              <Button>
                Vào học N5–N1 miễn phí <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      )}

      {displayInfoMsg && (
        <div className="rounded-2xl border border-[#cfe0cb] bg-[#e9f0e7] p-4 text-center text-sm font-semibold text-[#26563e]">
          {displayInfoMsg}
        </div>
      )}

      {errorMsg && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-sm font-semibold text-red-700">
          {errorMsg}
        </div>
      )}

      {isPro && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#cfe0cb] bg-gradient-to-r from-[#eaf2e8] to-[#f8fbf7] p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#26563e] text-white">
              <Crown className="h-6 w-6 text-[#f4cf88]" />
            </div>
            <div>
              <div className="font-bold text-[#1a231c]">
                Tài khoản Haru Pro đang hoạt động
              </div>
              <div className="text-xs text-[#526053]">
                {billingStatus?.proExpiresAt
                  ? `Thời hạn hiệu lực đến: ${new Date(billingStatus.proExpiresAt).toLocaleDateString("vi-VN")}`
                  : "Gói Trọn Đời — Sử dụng vĩnh viễn"}
              </div>
            </div>
          </div>
          <Link href="/courses?level=N4">
            <Button>Vào học ngay khóa N4 →</Button>
          </Link>
        </div>
      )}

      {/* 4 Pricing Plans Grid */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#1a231c]">
              Chọn gói học phù hợp với bạn
            </h2>
            <p className="text-xs text-[#626b63]">
              Giá đã bao gồm đầy đủ quyền truy cập, niêm yết bằng VNĐ — thanh
              toán chuyển khoản VietQR an toàn.
            </p>
          </div>
          <span className="rounded-full border border-[#e4dfd1] bg-white px-3 py-1 text-[11px] font-semibold text-[#5c655d]">
            Không tự động gia hạn trừ tiền ngầm
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {/* Free */}
          <Card className="flex flex-col justify-between">
            <CardContent className="flex h-full flex-col justify-between space-y-5 p-6">
              <div className="space-y-3.5">
                <span className="inline-block rounded-full bg-[#f3f0e7] px-2.5 py-0.5 text-[10px] font-bold text-[#6f7770] uppercase">
                  Trải nghiệm cơ bản
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#1a231c]">
                    Haru Free
                  </h3>
                  <p className="text-xs text-[#626b63]">
                    Làm quen tiếng Nhật từ đầu
                  </p>
                </div>
                <div>
                  <span className="text-3xl font-bold text-[#1a231c]">0đ</span>
                  <span className="ml-1.5 text-xs text-[#626b63]">
                    miễn phí
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-[#454d46] sm:text-sm">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
                    <span>Học thử 3 bài N5 đầu tiên</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
                    <span>Hỏi đáp văn bản cùng Haru AI</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
                    <span>Bảng Kanji 3D &amp; từ vựng mẫu</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
                    <span>Lưu tiến độ học trên mọi thiết bị</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-1.5">
                <Button variant="outline" className="w-full" disabled>
                  {isPro ? "Gói cơ bản" : "Đang sử dụng"}
                </Button>
                <p className="text-center text-[11px] text-[#848d85]">
                  Không yêu cầu thẻ thanh toán
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Pro Monthly */}
          <Card className="flex flex-col justify-between">
            <CardContent className="flex h-full flex-col justify-between space-y-5 p-6">
              <div className="space-y-3.5">
                <span className="inline-block rounded-full bg-[#e9f0e7] px-2.5 py-0.5 text-[10px] font-bold text-[#26563e] uppercase">
                  Linh hoạt 30 ngày
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#1a231c]">
                    Pro 1 Tháng
                  </h3>
                  <p className="text-xs text-[#626b63]">
                    Học tăng tốc ngắn hạn theo tháng
                  </p>
                </div>
                <div>
                  <span className="text-3xl font-bold text-[#1a231c]">
                    {formatVnd(monthlyPlan?.priceVnd ?? 99000)}
                  </span>
                  <span className="ml-1.5 text-xs text-[#626b63]">
                    / 30 ngày
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-[#454d46] sm:text-sm">
                  {(
                    monthlyPlan?.features ?? [
                      `Mở khóa toàn bộ ${HARU_STATS.lessons} bài N5 → N1`,
                      `${HARU_STATS.exercisesFormatted}+ bài tập kèm giải thích chi tiết`,
                      "Đối thoại giọng nói trực tiếp Haru Sensei AI",
                      `Ôn SRS & Luyện ${HARU_STATS.tests} đề JLPT không giới hạn`,
                    ]
                  ).map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-1.5">
                {!proPaymentsEnabled ? (
                  <Link href="/courses" className="block">
                    <Button variant="secondary" className="w-full">
                      Đang mở N5–N1 miễn phí →
                    </Button>
                  </Link>
                ) : session?.accessToken ? (
                  <Button
                    variant="secondary"
                    className="w-full"
                    disabled={checkoutMutation.isPending}
                    onClick={() => openConfirmStep("PRO_MONTHLY")}
                  >
                    Chọn Pro 1 Tháng
                  </Button>
                ) : (
                  <Link href="/login" className="block">
                    <Button variant="secondary" className="w-full">
                      Đăng nhập để mua
                    </Button>
                  </Link>
                )}
                <p className="text-center text-[11px] text-[#848d85]">
                  Trả trước 1 lần · Không tự gia hạn
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Pro Yearly - Recommended */}
          <Tilt3DCard maxTilt={4}>
            <Card className="relative flex h-full flex-col justify-between border-2 border-[#26563e] bg-gradient-to-b from-[#edf4ec] to-[#f8fbf7] shadow-[0_16px_38px_-18px_rgba(38,86,62,0.35)]">
              <CardContent className="flex h-full flex-col justify-between space-y-5 p-6">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#26563e] px-2.5 py-0.5 text-[10px] font-bold text-white uppercase">
                      <Sparkles className="h-3 w-3 text-[#f4cf88]" />
                      Tiết kiệm 33%
                    </span>
                    <span className="text-[10px] font-bold text-[#26563e]">
                      PHỔ BIẾN NHẤT
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1a231c]">
                      Pro 1 Năm
                    </h3>
                    <p className="text-xs text-[#526053]">
                      Đồng hành xuyên suốt từ N5 lên đến N1
                    </p>
                  </div>
                  <div>
                    <span className="text-3xl font-bold text-[#1a231c]">
                      {formatVnd(yearlyPlan?.priceVnd ?? 799000)}
                    </span>
                    <span className="ml-1.5 text-xs text-[#526053]">
                      / 365 ngày
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#313b33] sm:text-sm">
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
                      <span>Toàn bộ quyền lợi Pro suốt 12 tháng</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
                      <span>Đối thoại giọng nói AI 3D mỗi ngày</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
                      <span>Trọn bộ học liệu &amp; đề thi JLPT N5 → N1</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
                      <span>Tiết kiệm ~389.000đ so với mua tháng</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-1.5">
                  {!proPaymentsEnabled ? (
                    <Link href="/courses" className="block">
                      <Button className="w-full">
                        Học N5–N1 miễn phí ngay <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  ) : session?.accessToken ? (
                    <Button
                      className="w-full"
                      disabled={checkoutMutation.isPending}
                      onClick={() => openConfirmStep("PRO_YEARLY")}
                    >
                      Chọn Pro 1 Năm <ArrowRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Link href="/login" className="block">
                      <Button className="w-full">
                        Đăng nhập để nâng cấp <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  )}
                  <p className="text-center text-[11px] text-[#526053]">
                    Chỉ ~66.500đ/tháng · Không tự gia hạn
                  </p>
                </div>
              </CardContent>
            </Card>
          </Tilt3DCard>

          {/* Pro Lifetime - Gold */}
          <Card className="flex flex-col justify-between border-[#e2cfab] bg-gradient-to-b from-[#faf4e4] to-[#fffdf8]">
            <CardContent className="flex h-full flex-col justify-between space-y-5 p-6">
              <div className="space-y-3.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#e5d5b0] bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#966a1d] uppercase">
                  <Crown className="h-3 w-3" />
                  Giá trị nhất · Vĩnh viễn
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#1a231c]">
                    Pro Trọn Đời
                  </h3>
                  <p className="text-xs text-[#6d624c]">
                    Mua 1 lần duy nhất, dùng mãi mãi
                  </p>
                </div>
                <div>
                  <span className="text-3xl font-bold text-[#1a231c]">
                    {formatVnd(lifetimePlan?.priceVnd ?? 1490000)}
                  </span>
                  <span className="ml-1.5 text-xs text-[#6d624c]">
                    / trọn đời
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-[#454d46] sm:text-sm">
                  {(
                    lifetimePlan?.features ?? [
                      "Thanh toán 1 lần, sử dụng vĩnh viễn",
                      "Mở khóa trọn bộ 80 bài JLPT N5 → N1 & cập nhật mới",
                      "Huy hiệu thành viên Pro Trọn Đời",
                      "Ưu tiên hỗ trợ & cập nhật tính năng AI mới",
                    ]
                  ).map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#966a1d]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-1.5">
                {!proPaymentsEnabled ? (
                  <Link href="/courses" className="block">
                    <Button
                      variant="outline"
                      className="w-full border-[#d7be8d] bg-white text-[#7e5816] hover:bg-[#f6efdd]"
                    >
                      Tạm hoãn thu phí · Học miễn phí →
                    </Button>
                  </Link>
                ) : session?.accessToken ? (
                  <Button
                    variant="outline"
                    className="w-full border-[#d7be8d] bg-white text-[#7e5816] hover:bg-[#f6efdd]"
                    disabled={checkoutMutation.isPending}
                    onClick={() => openConfirmStep("PRO_LIFETIME")}
                  >
                    Chọn Pro Trọn Đời →
                  </Button>
                ) : (
                  <Link href="/login" className="block">
                    <Button
                      variant="outline"
                      className="w-full border-[#d7be8d] bg-white text-[#7e5816] hover:bg-[#f6efdd]"
                    >
                      Đăng nhập để mua
                    </Button>
                  </Link>
                )}
                <p className="text-center text-[11px] text-[#7c7056]">
                  Không bao giờ phải gia hạn lại
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 3-Step Buying Process */}
      <Card className="border-[#e2ddd0] bg-white/95">
        <CardContent className="grid gap-4 p-5 sm:grid-cols-3 sm:p-6">
          {[
            {
              step: "Bước 01",
              title: "Rà soát đơn & Đồng ý điều khoản",
              desc: "Kiểm tra đúng tên gói, thời hạn, số tiền VNĐ và tích đồng ý điều khoản minh bạch.",
            },
            {
              step: "Bước 02",
              title: "Quét VietQR MB Bank đúng mã",
              desc: "Chuyển khoản theo đúng mã nội dung NIHON-... hoặc hủy đơn ngay nếu đổi ý.",
            },
            {
              step: "Bước 03",
              title: "Kích hoạt Pro & Lưu hóa đơn",
              desc: "Hệ thống/Admin xác nhận chuyển khoản và mở trọn bộ N5 → N1 + Voice AI 3D.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#ece8dc] bg-[#faf8f2] p-4"
            >
              <div className="text-[10px] font-bold tracking-wider text-[#26563e] uppercase">
                {item.step}
              </div>
              <div className="mt-1 text-sm font-bold text-[#1a231c]">
                {item.title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#626b63]">
                {item.desc}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Comparison Table */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[#1a231c]">
          So sánh chi tiết quyền lợi Free vs Pro
        </h2>
        <Card>
          <CardContent className="overflow-x-auto p-0">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#e4dfd1] text-[10px] font-bold tracking-wider text-[#767e77] uppercase">
                  <th className="px-5 py-4 sm:px-6">Tính năng</th>
                  <th className="px-4 py-4">Haru Free</th>
                  <th className="px-5 py-4 text-[#26563e] sm:px-6">Haru Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efeae0]">
                {[
                  ["Lộ trình Sơ cấp N5 & N4", "Đang mở miễn phí giai đoạn đầu", "Trọn bộ 50 bài N5–N4"],
                  ["Trung & Cao cấp N3 → N1", "Đang mở miễn phí giai đoạn đầu", "Trọn bộ 30 bài N3–N1"],
                  ["Từ vựng & Ngữ pháp", "Trong bài & N5–N4 cơ bản", `${HARU_STATS.vocabularyFormatted}+ từ & ${HARU_STATS.grammarFormatted} mẫu câu`],
                  ["Kanji 3D & Bộ thủ", "Chuẩn KanjiVG", `${HARU_STATS.kanjiFormatted} chữ Kanji & ${HARU_STATS.radicals} bộ thủ`],
                  ["Bài tập & giải thích", "Cơ bản", `${HARU_STATS.exercisesFormatted}+ bài giải thích 4 tầng`],
                  ["Luyện nghe & Flashcard SRS", "Giới hạn cơ bản", "Đa cảnh hội thoại & không giới hạn"],
                  ["Đối thoại Robot AI 3D (Voice)", "Theo hạn mức", "Ưu tiên & mở rộng mỗi ngày"],
                  ["Luyện đề JLPT N5–N1", "Đề mẫu trải nghiệm", `Mở khóa toàn bộ ${HARU_STATS.tests} đề thi`],
                ].map(([label, freeCol, proCol]) => (
                  <tr key={label} className="hover:bg-[#faf8f3]">
                    <td className="px-5 py-3.5 font-semibold text-[#1a231c] sm:px-6">
                      {label}
                    </td>
                    <td className="px-4 py-3.5 text-[#626b63]">{freeCol}</td>
                    <td className="px-5 py-3.5 font-bold text-[#26563e] sm:px-6">
                      {proCol}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>

      {/* Vietnam Legal Compliance & Consumer Guarantee Box */}
      <Card className="border-[#cfe0cb] bg-gradient-to-br from-[#eef5ec] via-[#f8fbf7] to-[#faf6eb]">
        <CardHeader className="border-b border-[#dde8da] pb-3">
          <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base text-[#1a231c]">
            <span className="flex items-center gap-2">
              <Scale className="h-4.5 w-4.5 text-[#26563e]" />
              Cam kết minh bạch &amp; Tuân thủ pháp luật Việt Nam
            </span>
            <Link
              href="/terms"
              className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1 text-xs font-bold text-[#26563e] shadow-2xs transition hover:bg-[#f4f1ea]"
            >
              Xem toàn văn điều khoản <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 pt-4 text-xs leading-relaxed text-[#454d46] sm:grid-cols-2">
          <div className="rounded-xl border border-[#dce6da] bg-white/85 p-3.5">
            <div className="font-bold text-[#1a231c]">
              1. Giao dịch điện tử &amp; Giá niêm yết (NĐ 52/2013 &amp; NĐ 85/2021)
            </div>
            <p className="mt-1 text-[#5c655d]">
              Công khai đơn giá VNĐ, số tài khoản MB Bank 0000000000 và nội dung
              chuyển khoản riêng từng đơn. Không thu phí ẩn, không tự động trừ
              tiền gia hạn.
            </p>
          </div>
          <div className="rounded-xl border border-[#dce6da] bg-white/85 p-3.5">
            <div className="font-bold text-[#1a231c]">
              2. Quyền hủy đơn &amp; Hoàn tiền (Luật BVQLNTD 2023)
            </div>
            <p className="mt-1 text-[#5c655d]">
              Hủy đơn đang chờ miễn phí bất kỳ lúc nào. Hoàn tiền 100% trong 3–5
              ngày làm việc nếu chuyển khoản nhầm/trùng hoặc lỗi hệ thống không
              khắc phục được quá 72 giờ.
            </p>
          </div>
          <div className="rounded-xl border border-[#dce6da] bg-white/85 p-3.5">
            <div className="font-bold text-[#1a231c]">
              3. Bảo vệ dữ liệu cá nhân (Nghị định 13/2023/NĐ-CP)
            </div>
            <p className="mt-1 text-[#5c655d]">
              Thông tin tài khoản &amp; hồ sơ Haru AI (tên, tuổi, nơi ở, quê
              quán) chỉ dùng cho học tập. Bạn có quyền xem, sửa hoặc xóa sạch dữ
              liệu bất cứ lúc nào.
            </p>
          </div>
          <div className="rounded-xl border border-[#dce6da] bg-white/85 p-3.5">
            <div className="font-bold text-[#1a231c]">
              4. Bản quyền &amp; Sở hữu trí tuệ Việt Nam
            </div>
            <p className="mt-1 text-[#5c655d]">
              Tài khoản Haru Pro cấp quyền sử dụng cá nhân hợp pháp; không chia
              sẻ công khai, sao chép phát tán thương mại học liệu trái phép.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Order History */}
      {billingStatus && billingStatus.orders.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Lịch sử đơn hàng của bạn
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 text-sm">
            {billingStatus.orders.map((o) => (
              <div
                key={o.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e4dfd1] bg-[#fbfaf7] px-4 py-3"
              >
                <div className="space-y-0.5">
                  <div>
                    <span className="font-bold text-[#1a231c]">
                      {o.planCode}
                    </span>{" "}
                    ·{" "}
                    <span className="font-mono text-xs text-[#526053]">
                      {o.transferCode}
                    </span>{" "}
                    ·{" "}
                    <span className="font-semibold text-[#26563e]">
                      {formatVnd(o.amountVnd)}
                    </span>
                  </div>
                  {o.note && (
                    <div className="text-xs text-[#626b63]">{o.note}</div>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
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
                      ? "ĐÃ KÍCH HOẠT"
                      : o.status === "CANCELLED"
                        ? "ĐÃ HỦY"
                        : "CHỜ XÁC NHẬN"}
                  </Badge>
                  {o.status === "PENDING" && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          checkoutOrderIdRef.current = o.id;
                          activePendingOrderIdsRef.current.add(o.id);
                          setCheckoutData({
                            order: o,
                            paymentInfo: {
                              bankName: "MB Bank (Ngân hàng Quân Đội)",
                              accountNo: "0000000000",
                              accountName: "HARU PRO ACCOUNT",
                              amountVnd: o.amountVnd,
                              transferContent: o.transferCode,
                              qrImageUrl: `https://img.vietqr.io/image/MB-0000000000-compact2.png?amount=${o.amountVnd}&addInfo=${encodeURIComponent(o.transferCode)}`,
                            },
                          });
                        }}
                      >
                        <QrCode className="h-3.5 w-3.5" /> Xem QR / Báo CK
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={cancelOrderMutation.isPending}
                        onClick={() => cancelOrderMutation.mutate(o.id)}
                        className="text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <XCircle className="h-3.5 w-3.5" /> Hủy đơn
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Step 1 Dialog: Review Order Details & Legal Consent (NĐ 52/2013/NĐ-CP) */}
      <Dialog
        open={Boolean(pendingPlanConfirm)}
        onClose={() => {
          setPendingPlanConfirm(null);
          setTermsAccepted(false);
        }}
        title="Xác nhận thông tin đơn hàng & Điều khoản"
      >
        {pendingPlanConfirm && (
          <div className="space-y-4 text-sm">
            <div className="rounded-2xl border border-[#e4dfd1] bg-[#faf8f2] p-4 text-xs space-y-2">
              <div className="flex justify-between gap-2">
                <span className="text-[#626b63]">Gói nâng cấp:</span>
                <span className="font-bold text-[#1a231c]">
                  {PLAN_SUMMARY[pendingPlanConfirm].title}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#626b63]">Thời hạn sử dụng:</span>
                <span className="font-semibold text-[#1a231c]">
                  {PLAN_SUMMARY[pendingPlanConfirm].durationLabel}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#626b63]">Hình thức thanh toán:</span>
                <span className="font-semibold text-[#26563e]">
                  VietQR 1 lần (Không tự gia hạn)
                </span>
              </div>
              <div className="flex justify-between gap-2 border-t border-[#e4dfd1] pt-2 text-sm">
                <span className="font-bold text-[#1a231c]">
                  Tổng thanh toán (VNĐ):
                </span>
                <span className="font-bold text-[#26563e]">
                  {formatVnd(getPlanPrice(pendingPlanConfirm))}
                </span>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 rounded-2xl border border-[#d6e2d3] bg-[#f4f8f2] p-3.5 text-xs leading-relaxed text-[#313b33]">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#26563e] cursor-pointer"
              />
              <span>
                Tôi đã đọc, rà soát thông tin đơn hàng và đồng ý với{" "}
                <Link
                  href="/terms"
                  target="_blank"
                  className="font-bold text-[#26563e] underline"
                >
                  Điều khoản sử dụng, Chính sách thanh toán – hoàn tiền &amp; Bảo
                  vệ dữ liệu cá nhân (Nghị định 13/2023/NĐ-CP)
                </Link>{" "}
                theo pháp luật Việt Nam.
              </span>
            </label>

            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setPendingPlanConfirm(null);
                  setTermsAccepted(false);
                }}
              >
                Đóng
              </Button>
              <Button
                disabled={!termsAccepted || checkoutMutation.isPending}
                onClick={() => checkoutMutation.mutate(pendingPlanConfirm)}
              >
                <FileCheck2 className="h-4 w-4" />
                {checkoutMutation.isPending
                  ? "Đang tạo mã QR..."
                  : "Đồng ý & Tạo mã VietQR"}
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* Step 2 Dialog: VietQR Checkout */}
      <Dialog
        open={Boolean(checkoutData)}
        onClose={() => {
          checkoutOrderIdRef.current = null;
          setCheckoutData(null);
        }}
        title="Thanh toán nâng cấp Haru Pro"
      >
        {checkoutData && (
          <div className="space-y-4 text-sm">
            <div className="flex flex-col items-center rounded-2xl border border-[#e4dfd1] bg-[#faf8f2] p-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#26563e]">
                <QrCode className="h-4 w-4" />
                Quét mã VietQR để chuyển khoản
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={checkoutData.paymentInfo.qrImageUrl}
                alt="VietQR Payment"
                className="h-48 w-48 rounded-xl border border-[#e4dfd1] bg-white object-contain p-1"
              />
            </div>

            <div className="space-y-2 rounded-2xl bg-[#faf8f2] p-4 text-xs">
              <div>
                Ngân hàng:{" "}
                <span className="font-bold">
                  {checkoutData.paymentInfo.bankName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>
                  Số tài khoản:{" "}
                  <span className="font-mono text-sm font-bold text-[#1a231c]">
                    {checkoutData.paymentInfo.accountNo}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copyText("stk", checkoutData.paymentInfo.accountNo)
                  }
                  className="inline-flex items-center gap-1 rounded border border-[#e4dfd1] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#26563e] hover:bg-[#e9f0e7] cursor-pointer"
                >
                  <Copy className="h-3 w-3" />
                  {copiedField === "stk" ? "Đã chép" : "Chép STK"}
                </button>
              </div>
              <div>
                Số tiền chính xác:{" "}
                <span className="font-bold text-[#26563e]">
                  {formatVnd(checkoutData.paymentInfo.amountVnd)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>
                  Nội dung CK:{" "}
                  <span className="rounded bg-[#f6efdd] px-2 py-0.5 font-mono font-bold text-[#966a1d]">
                    {checkoutData.paymentInfo.transferContent}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copyText("code", checkoutData.paymentInfo.transferContent)
                  }
                  className="inline-flex items-center gap-1 rounded border border-[#e4dfd1] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#26563e] hover:bg-[#e9f0e7] cursor-pointer"
                >
                  <Copy className="h-3 w-3" />
                  {copiedField === "code" ? "Đã chép" : "Chép mã"}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#526053]">
                Ghi chú giao dịch (tùy chọn — tên người chuyển / giờ CK)
              </label>
              <Input
                value={senderNote}
                onChange={(e) => setSenderNote(e.target.value)}
                placeholder="VD: Nguyen Van A da CK MB Bank luc 14:30"
              />
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-[#cfe0cb] bg-[#eef5ec] p-3 text-xs text-[#26563e]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 animate-pulse text-[#26563e]" />
              <span>
                <strong>Đang tự động kiểm tra giao dịch SePay mỗi 4,5 giây...</strong>{" "}
                Chuyển khoản đúng nội dung{" "}
                <code className="font-mono font-bold">
                  {checkoutData.paymentInfo.transferContent}
                </code>{" "}
                và đủ tiền, gói Pro sẽ tự mở ngay lập tức mà bạn không cần tải
                lại trang.
              </span>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>
                Đơn chỉ kích hoạt <strong>Haru Pro</strong> sau khi xác nhận tiền
                đã vào đúng tài khoản. Nếu chuyển nhầm hoặc muốn hủy đơn chưa
                chuyển, bạn được bảo vệ theo{" "}
                <Link href="/terms" className="font-bold underline">
                  Chính sách hoàn tiền &amp; hủy đơn
                </Link>
                .
              </span>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                variant="outline"
                disabled={cancelOrderMutation.isPending}
                onClick={() => cancelOrderMutation.mutate(checkoutData.order.id)}
                className="sm:w-1/3 text-red-600 hover:bg-red-50"
              >
                <XCircle className="h-4 w-4" />
                Hủy đơn
              </Button>
              <Button
                className="sm:flex-1"
                disabled={reportTransferMutation.isPending}
                onClick={() =>
                  reportTransferMutation.mutate({
                    orderId: checkoutData.order.id,
                    note: senderNote,
                  })
                }
              >
                <ShieldCheck className="h-4 w-4" />
                {reportTransferMutation.isPending
                  ? "Đang gửi..."
                  : "Tôi đã chuyển khoản"}
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
