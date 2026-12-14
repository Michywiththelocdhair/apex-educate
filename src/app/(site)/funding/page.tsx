// The funding page was removed. This sends old links to the Schools page.
import { redirect } from "next/navigation";

export default function Page() {
  redirect("/schools");
}
