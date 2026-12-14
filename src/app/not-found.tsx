import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { NotFoundBody } from "@/components/site/NotFoundBody";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main"><NotFoundBody /></main>
      <SiteFooter />
    </>
  );
}
