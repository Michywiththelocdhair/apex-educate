import { requireUser } from "@/lib/auth";
import { canUseSpace, cohortSize } from "@/lib/discussion";
import { cohort } from "@/content/equilead";
import { BackLink, NoAccess } from "@/components/members/ui";
import { DiscussionBoard, Guidelines } from "@/components/members/Discussion";

export const metadata = { title: "EquiLead cohort discussion" };

export default async function EquiLeadDiscussion() {
  const user = await requireUser("/learning/equilead/discussion");
  if (!(await canUseSpace(user.id, "equilead-2026", user.isAdmin))) return <NoAccess product="the EquiLead discussion" page="/equilead" />;
  const size = await cohortSize("equilead");
  return (
    <div className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
      <div className="stack" style={{ ["--gap" as string]: "32px" }}>
        <div className="stack" style={{ ["--gap" as string]: "14px" }}>
          <BackLink href="/learning/equilead">← Your EquiLead year</BackLink>
          <p className="eyebrow">EquiLead Programme</p>
          <h1 className="h1">Cohort discussion</h1>
          <p className="lead" style={{ maxWidth: 760 }}>Ask questions, share what is working and talk through each month's toolkit with other school leaders. Rachel joins in every week.</p>
        </div>
        <div className="gcols" style={{ ["--cols" as string]: "minmax(0, 1fr) 320px", gap: 40, alignItems: "start" }}>
          <DiscussionBoard space="equilead-2026" />
          <div className="stack" style={{ ["--gap" as string]: "20px" }}>
            <Guidelines who="EquiLead leaders in your cohort" />
            <div className="card card--cream" style={{ padding: 24 }}>
              <p className="eyebrow">Your cohort</p>
              <p className="p" style={{ fontSize: 15 }}>{size.leaders} leaders from {size.schools} schools · {cohort.name}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
