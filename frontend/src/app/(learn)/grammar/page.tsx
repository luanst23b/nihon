import { redirect } from "next/navigation";

export default function GrammarRedirectPage() {
  redirect("/search?type=grammar");
}
