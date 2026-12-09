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
import type { Course } from "@/types";

interface AdminLesson {
  id: string;
  slug: string;
  title: string;
  order: number;
  course: { id: string; title: string; level: string };
  _count: { vocabulary: number; grammar: number };
}

export default function AdminLessonsPage() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  const [courseId, setCourseId] = useState("");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [order, setOrder] = useState(5);

  const { data: coursesRes } = useQuery({
    queryKey: ["courses"],
    queryFn: () => apiGet<Course[]>("/courses"),
  });

  const { data: lessonsRes, isLoading } = useQuery({
    queryKey: ["admin-lessons", session?.accessToken],
    queryFn: () =>
      apiGet<AdminLesson[]>("/admin/lessons", session?.accessToken),
    enabled: Boolean(session?.accessToken),
  });

  const createMutation = useMutation({
    mutationFn: () =>
      apiPost(
        "/admin/lessons",
        {
          courseId: courseId || coursesRes?.data?.[0]?.id,
          title,
          slug,
          summary,
          order: Number(order),
          content: { objectives: [], dialogue: [] },
        },
        session?.accessToken,
      ),
    onSuccess: () => {
      setTitle("");
      setSlug("");
      setSummary("");
      queryClient.invalidateQueries({ queryKey: ["admin-lessons"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      apiDelete(`/admin/lessons/${id}`, session?.accessToken),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin-lessons"] }),
  });

  const courses = coursesRes?.data ?? [];
  const lessons = lessonsRes?.data ?? [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Quản lý bài học</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Thêm bài học mới</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createMutation.mutate();
            }}
            className="grid gap-3 sm:grid-cols-2"
          >
            <select
              value={courseId || courses[0]?.id || ""}
              onChange={(e) => setCourseId(e.target.value)}
              className="flex h-10 rounded-lg border border-[#e6dfd5] bg-white px-3 text-sm"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  [{c.level}] {c.title}
                </option>
              ))}
            </select>
            <Input
              type="number"
              min={1}
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              placeholder="Thứ tự bài"
            />
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tiêu đề bài học"
              required
            />
            <Input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="Slug (vd: n5-bai-5-gia-dinh)"
              required
            />
            <Input
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Tóm tắt ngắn"
              className="sm:col-span-2"
            />
            <Button
              type="submit"
              disabled={createMutation.isPending}
              className="sm:w-fit"
            >
              <Plus className="h-4 w-4" />
              Tạo bài học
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
                  <th className="py-2 pr-3">Cấp độ</th>
                  <th className="py-2 pr-3">Bài học</th>
                  <th className="py-2 pr-3">Slug</th>
                  <th className="py-2 pr-3">Từ / Ngữ pháp</th>
                  <th className="py-2 text-right">Xóa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6dfd5]/60">
                {lessons.map((l) => (
                  <tr key={l.id}>
                    <td className="py-3 pr-3">
                      <Badge variant="secondary">{l.course.level}</Badge>
                    </td>
                    <td className="py-3 pr-3 font-medium">{l.title}</td>
                    <td className="py-3 pr-3 text-xs text-[#6b645c]">
                      {l.slug}
                    </td>
                    <td className="py-3 pr-3 text-xs">
                      {l._count.vocabulary} từ · {l._count.grammar} NP
                    </td>
                    <td className="py-3 text-right">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => deleteMutation.mutate(l.id)}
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

