import { fetchPublicApiEnvelope } from "@/lib/server-api";
import type { Course } from "@/types";
import { CoursesClient } from "./CoursesClient";

export const revalidate = 3600;

export default async function CoursesPage() {
  const initialEnvelope = await fetchPublicApiEnvelope<Course[]>(
    "/courses",
    3600,
    5000,
  );

  return <CoursesClient initialEnvelope={initialEnvelope} />;
}
