import { redirect } from "next/navigation";

export default function VocabularyRedirectPage() {
  redirect("/search?type=vocab");
}
