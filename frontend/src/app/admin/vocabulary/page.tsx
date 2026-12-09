"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { apiDelete, apiGet, apiPost } from "@/lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { JlptLevel, Vocabulary } from "@/types";

export default function AdminVocabularyPage() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  const [word, setWord] = useState("");
  const [reading, setReading] = useState("");
  const [sinoVi, setSinoVi] = useState("");
  const [meaningVi, setMeaningVi] = useState("");
  const [level, setLevel] = useState<JlptLevel>("N5");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-vocabulary"],
    queryFn: () => apiGet<Vocabulary[]>("/vocabulary?limit=100"),
  });

  const createMutation = useMutation({
    mutationFn: () =>
      apiPost(
        "/admin/vocabulary",
        { word, reading, sinoVi, meaningVi, level },
        session?.accessToken,
      ),
    onSuccess: () => {
      setWord("");
      setReading("");
      setSinoVi("");
      setMeaningVi("");
      queryClient.invalidateQueries({ queryKey: ["admin-vocabulary"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      apiDelete(`/admin/vocabulary/${id}`, session?.accessToken),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin-vocabulary"] }),
  });

  const items = data?.data ?? [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Quản lý từ vựng</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Thêm từ vựng mới</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createMutation.mutate();
            }}
            className="grid gap-3 sm:grid-cols-3"
          >
            <Input
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="Từ (vd: 会社)"
              required
            />
            <Input
              value={reading}
              onChange={(e) => setReading(e.target.value)}
              placeholder="Cách đọc (vd: かいしゃ)"
              required
            />
            <Input
              value={sinoVi}
              onChange={(e) => setSinoVi(e.target.value)}
              placeholder="Âm Hán (vd: HỘI XÃ)"
            />
            <Input
              value={meaningVi}
              onChange={(e) => setMeaningVi(e.target.value)}
              placeholder="Nghĩa tiếng Việt (vd: Công ty)"
              className="sm:col-span-2"
              required
            />
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as JlptLevel)}
              className="flex h-10 rounded-lg border border-[#e6dfd5] bg-white px-3 text-sm"
            >
              {(["N5", "N4", "N3", "N2", "N1"] as const).map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
            <Button
              type="submit"
              disabled={createMutation.isPending}
              className="sm:w-fit"
            >
              <Plus className="h-4 w-4" />
              Thêm từ
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="overflow-x-auto p-5">
          {isLoading ? (
            <p className="text-sm text-[#6b645c]">Đang tải...</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#e6dfd5] text-xs text-[#6b645c] uppercase">
                  <th className="py-2 pr-3">Từ</th>
                  <th className="py-2 pr-3">Đọc</th>
                  <th className="py-2 pr-3">Nghĩa</th>
                  <th className="py-2 pr-3">Cấp độ</th>
                  <th className="py-2 text-right">Xóa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6dfd5]/60">
                {items.map((v) => (
                  <tr key={v.id}>
                    <td className="py-3 pr-3 font-bold">{v.word}</td>
                    <td className="py-3 pr-3 text-[#1e3a5f]">{v.reading}</td>
                    <td className="py-3 pr-3">{v.meaningVi}</td>
                    <td className="py-3 pr-3">
                      <Badge variant="secondary">{v.level}</Badge>
                    </td>
                    <td className="py-3 text-right">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => deleteMutation.mutate(v.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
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

