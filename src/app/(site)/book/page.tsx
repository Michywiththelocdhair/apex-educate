// The book page was removed. Old links go straight to the book on Amazon.
import { redirect } from "next/navigation";
import { contact } from "@/components/site/nav";

export default function Page() {
  redirect(contact.amazon);
}
