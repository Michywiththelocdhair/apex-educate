import { requireUser } from "@/lib/auth";
import { canUseSpace } from "@/lib/discussion";
import { BackLink, NoAccess } from "@/components/members/ui";
import { DiscussionBoard, Guidelines } from "@/components/members/Discussion";

export const metadata = { title: "GEMS staff discussion" };

export default async function GemsDiscussion() {
  const user = await requireUser("/learning/handling-racist-incidents/discussion");
  if (!(await canUseSpace(user.id, "gems", user.isAdmin))) return <NoAccess product="the GEMS discussion" page="/handling-racist-incidents" />;
  return (
    <div className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
      <div className="stack" style={{ ["--gap" as string]: "32px" }}>
        <div className="stack" style={{ ["--gap" as string]: "14px" }}>
          <BackLink href="/learning/handling-racist-incidents">← Handling Racist Incidents</BackLink>
          <p className="eyebrow">GEMS edition</p>
          <h1 className="h1">Staff discussion</h1>
          <p className="lead" style={{ maxWidth: 760 }}>Share what has worked, ask questions and see how other schools in the group are responding.</p>
        </div>
        <div className="gcols" style={{ ["--cols" as string]: "minmax(0, 1fr) 320px", gap: 40, alignItems: "start" }}>
          <DiscussionBoard space="gems" />
          <Guidelines who="GEMS staff" />
        </div>
      </div>
    </div>
  );
}
