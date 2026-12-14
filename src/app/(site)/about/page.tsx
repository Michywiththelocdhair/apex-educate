// Converted from the "About" design on the canvas. Edit the words directly below.
import { YouTubeVideo } from "@/components/site/YouTubeVideo";
import { Gallery } from "@/components/site/Gallery";
import Link from "next/link";
import { contact } from "@/components/site/nav";

export const metadata = { title: "About Rachel Clarke" };

// Photos in the gallery. Add or reorder them here (files go in public/images).
const galleryPhotos = [
  { src: "/images/rachel-tedx-stage.jpg", caption: "Speaking at TEDx Bute Street" },
  { src: "/images/rachel-presenting-slide.jpg", caption: "Leading anti-racism professional learning for school staff" },
  { src: "/images/betty-statue-close.jpg", caption: "The statue of Betty Campbell in Cardiff" },
  { src: "/images/rachel-five-nations.jpg", caption: "At a Five Nations Network event" },
  { src: "/images/workshop-full-room.jpg", caption: "A full room for a professional learning session" },
  { src: "/images/betty-mural-gentleness.jpg", caption: "A mural of Betty Campbell: Gentleness, Addfwynder" },
  { src: "/images/diversity-conference-group.jpg", caption: "At a diversity and anti-racist professional learning conference" },
  { src: "/images/rachel-conference-keynote.jpg", caption: "Giving a keynote at a leadership conference" },
  { src: "/images/betty-statue-unveiling.jpg", caption: "The unveiling of Betty Campbell's statue" },
  { src: "/images/rachel-with-csg-lead.jpg", caption: "After a staff development session" },
  { src: "/images/rachel-school-display.jpg", caption: "With a school's pupil artwork display" },
  { src: "/images/staff-group-photo.jpg", caption: "With a staff team after training" },
  { src: "/images/workshop-tables.jpg", caption: "Small-group discussion during a session" },
  { src: "/images/event-group-photo.jpg", caption: "With fellow speakers at an event" },
  { src: "/images/rachel-presenting-two-screens.jpg", caption: "Presenting at a school leaders' event" },
  { src: "/images/rachel-bw-standing.jpg", caption: "Rachel Clarke" },
];

export default function Page() {
  return (
    <>
      <section>
        <div className="container" style={{ paddingTop: "clamp(48px, 6.67vw, 96px)", paddingBottom: "clamp(48px, 6.67vw, 96px)" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "center" }}>
            <div style={{ flex: "1 1 480px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(44px, 5.6vw, 80px)", lineHeight: "1.02", letterSpacing: "-0.035em" }}>Meet <em>Rachel Clarke.</em></h1>
                <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#3a3e3c" }}>Rachel Clarke is a former deputy headteacher, a TEDx speaker and the author of <em>Because Someone Believed</em>. Through Apex Educate she helps school and organisation leaders talk about race with confidence, deal with racism when it happens, and open doors for the people coming up behind them.</p>
                <div style={{ display: "flex", gap: "28px", alignItems: "center", flexWrap: "wrap" }}><a href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2RBexjQXO8kgQaAkVIM5C3BAKBGg_K4ZLJnW_zFmH2nbrxmlTs8lNwHwKLxD8Hz-PW4-GwVkui" target="_blank" rel="noopener noreferrer" className="ax-btn">Book a free 15-minute call</a><a href="#tedx" className="ax-link" style={{ alignSelf: "flex-start" }}>Watch the TEDx talk ↓</a></div>
              </div>
            </div>
            <div style={{ flex: "1 1 440px", minWidth: "0" }}>
              <img src="/images/rachel-clarke.jpg" alt="Portrait of Rachel Clarke" style={{ width: "100%", height: "clamp(240px, 43.06vw, 620px)", objectFit: "cover", objectPosition: "50% 40%", borderRadius: "20px", display: "block" }} />
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Featured in and speaking engagements" style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="container ax-logo-strip">
          <p className="ax-small">Featured in and spoken at</p>
          <div className="ax-logo-strip__row">
            <img src="/images/logo-tedx-bute-street.png" alt="TEDx Bute Street" />
            <img src="/images/logo-bameed.png" alt="BAMEed Network" />
            <img src="/images/logo-women-in-leadership.png" alt="Women in Leadership Publication" />
            <img src="/images/logo-darpl.png" alt="DARPL" />
            <img src="/images/logo-sage.png" alt="Sage" />
          </div>
        </div>
      </section>
      <section>
        <div className="container" style={{ paddingTop: "clamp(48px, 8.33vw, 120px)", paddingBottom: "clamp(48px, 8.33vw, 120px)" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 6.11vw, 88px)", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 460px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <p className="ax-label">Rachel's story</p>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(27px, 3.06vw, 44px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>She learned leadership in the classroom, then in <em>the head's office.</em></h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#3a3e3c" }}>Rachel is the granddaughter of Betty Campbell, who ran Mount Stuart Primary in Butetown. Her mother went into school leadership too. Rachel followed them, first as a classroom teacher and then as a senior leader and deputy headteacher.</p>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#3a3e3c" }}>In school she saw the same pattern again and again. Staff wanted to do the right thing when racism came up, but nobody had shown them how. So she started teaching the teachers. In 2021 she co-founded a professional learning programme on handling racism in schools, and Mount Stuart Primary became the first school in Wales to take it on.</p>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#3a3e3c" }}>Apex Educate grew from that work. Today Rachel designs year-long action research programmes for local authorities, coaches leaders one to one, writes Welsh Government-funded professional learning, and speaks at conferences and staff days.</p>
                <blockquote style={{ margin: "8px 0 0", padding: "0 0 0 22px", borderLeft: "3px solid #a8cadc", fontFamily: "var(--voice)", fontStyle: "italic", fontSize: "clamp(22px, 1.94vw, 28px)", lineHeight: 1.3, letterSpacing: "-0.02em", color: "#1c3445" }}>“Educating the educators is key to sustained improvement in societal outcomes.”</blockquote>
              </div>
            </div>
            <div style={{ flex: "1 1 460px", minWidth: "0" }}>
              <ol className="about-timeline">
                <li><span className="about-timeline__when">The start</span><span className="about-timeline__what">Classroom teacher</span><span className="about-timeline__note">Rachel's first role in education, and the family trade.</span></li>
                <li><span className="about-timeline__when">Leadership</span><span className="about-timeline__what">Senior leader and deputy headteacher</span><span className="about-timeline__note">Leading staff, curriculum and culture from the inside.</span></li>
                <li><span className="about-timeline__when">2021</span><span className="about-timeline__what">Anti-racist professional learning</span><span className="about-timeline__note">Co-founded a programme for handling racism in schools, first adopted by Mount Stuart Primary.</span></li>
                <li><span className="about-timeline__when">Apex Educate</span><span className="about-timeline__what">Programmes for whole authorities</span><span className="about-timeline__note">Welsh Government-funded professional learning and action research, including 16 schools in the Vale of Glamorgan.</span></li>
                <li><span className="about-timeline__when">TEDx Bute Street</span><span className="about-timeline__what">Commitment to Care and Courage</span><span className="about-timeline__note">A talk on the pathway to antiracist leadership.</span></li>
                <li><span className="about-timeline__when">2026</span><span className="about-timeline__what">Author</span><span className="about-timeline__note"><em>Because Someone Believed</em>, on leadership, belonging and legacy for Global Majority professionals.</span></li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section style={{ background: "#1c3445" }}>
        <div className="container" style={{ paddingTop: "clamp(48px, 8.89vw, 128px)", paddingBottom: "clamp(48px, 8.89vw, 128px)", color: "#ffffff" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 6.11vw, 88px)", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 440px", minWidth: "0", position: "sticky", top: "120px" }}>
              <img src="/images/betty-portrait-banner.jpg" alt="Betty Campbell, pictured on a large banner on the side of a building in Cardiff" style={{ width: "100%", height: "clamp(240px, 36.11vw, 520px)", borderRadius: "20px", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
            </div>
            <div style={{ flex: "1 1 480px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <p className="ax-label ax-label--light">Rachel's grandmother</p>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(27px, 3.06vw, 44px)", lineHeight: "1.12", letterSpacing: "-0.03em", color: "#ffffff" }}>Betty Campbell, <em>Wales' first Black headteacher.</em></h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#d5dee3" }}>Betty was born in Butetown, Cardiff, in 1934. Her father, a Jamaican merchant seaman, was killed when his ship was torpedoed in the Second World War. She won a scholarship to Lady Margaret High School, where a headmistress told her a Black teacher was impossible. She cried at her desk, and then she decided to prove her wrong.</p>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#d5dee3" }}>In 1960 she was one of the first women to train at Cardiff Teacher Training College. She went on to spend 28 years at Mount Stuart Primary, becoming its headteacher in the 1970s. Her pupils learned about slavery, Black history and apartheid long before most schools taught them, and wrote letters of hope to Nelson Mandela while he was in prison. She met him when he visited Wales in 1998.</p>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#d5dee3" }}>She sat on the Commission for Racial Equality, served as a Cardiff councillor for Butetown, helped launch Black History Month Wales and was made an MBE in 2003. In 2021 her statue was unveiled in Central Square, Cardiff, after the public chose her in BBC Wales' Hidden Heroines vote.</p>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#d5dee3" }}>Betty believed in children other people had written off. That belief runs through Rachel's work, and gives her book its title.</p>
                <Link href="/betty-campbells-pathway" className="ax-link ax-link--light" style={{ alignSelf: "flex-start" }}>Explore Betty Campbell's Pathway</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section style={{ background: "#16293a", color: "#ffffff" }}>
        <div className="container" style={{ paddingTop: "clamp(40px, 4.44vw, 64px)", paddingBottom: "clamp(40px, 4.44vw, 64px)" }}>
          <ol className="betty-facts">
            <li><b>1934</b><span>Born in Butetown, Cardiff</span></li>
            <li><b>28</b><span>years at Mount Stuart Primary</span></li>
            <li><b>1998</b><span>Met Nelson Mandela in Wales</span></li>
            <li><b>MBE</b><span>for services to education, 2003</span></li>
            <li><b>2021</b><span>Statue unveiled in Central Square, Cardiff</span></li>
          </ol>
        </div>
      </section>
            <section id="tedx">
        <div className="container" style={{ paddingTop: "clamp(48px, 8.89vw, 128px)", paddingBottom: "clamp(48px, 8.89vw, 128px)" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "center" }}>
            <div style={{ flex: "1 1 400px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <p className="ax-label">TEDx talk</p>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.36vw, 34px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>Commitment to Care and Courage: The Pathway to Antiracist Leadership</h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#3a3e3c" }}>Rachel talks about her own path into leadership and what antiracist leadership asks of educators, parents and community leaders.</p>
              </div>
            </div>
            <div style={{ flex: "1 1 560px", minWidth: "0" }}>
              <YouTubeVideo id="IqGme5480Z0" title="Rachel Clarke at TEDx Bute Street: Commitment to Care and Courage" poster="/images/rachel-tedx-stage.jpg" height="clamp(240px, 29.17vw, 420px)" />
            </div>
          </div>
        </div>
      </section>
      <section id="gallery">
        <div className="container" style={{ paddingTop: "clamp(48px, 8.89vw, 128px)", paddingBottom: "clamp(48px, 8.89vw, 128px)", display: "flex", flexDirection: "column", gap: "clamp(28px, 3.33vw, 48px)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "640px" }}>
            <p className="ax-label">Gallery</p>
            <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(27px, 3.06vw, 44px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>Rachel at work, and <em>the legacy behind it.</em></h2>
          </div>
          <Gallery photos={galleryPhotos} />
        </div>
      </section>
      <section style={{ background: "#eef4f7" }}>
        <div className="container" style={{ paddingTop: "clamp(48px, 6.67vw, 96px)", paddingBottom: "clamp(48px, 6.67vw, 96px)" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "center" }}>
            <div style={{ flex: "0 1 240px", minWidth: "0" }}>
              <img src="/images/book-cover.jpg" alt="Front cover of Because Someone Believed by Rachel Clarke" style={{ width: "240px", height: "auto", borderRadius: "3px", boxShadow: "0 24px 48px rgba(28,52,69,0.25)", display: "block" }} />
            </div>
            <div style={{ flex: "1 1 480px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <p className="ax-label">The book</p>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.5vw, 36px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>Her book,{" "}<em>Because Someone Believed</em></h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#3a3e3c" }}><em>Because Someone Believed</em>{" "}draws on the leadership of Rachel's grandmother, her mother and her own career to show how to lead authentically and lift others as you rise.</p>
                <div style={{ display: "flex", gap: "28px", alignItems: "center", flexWrap: "wrap" }}><a href={contact.amazon} className="ax-btn" target="_blank" rel="noopener noreferrer">Get your copy on Amazon ↗</a><a href="https://app.becausesomeonebelieved.co.uk/" className="ax-link" style={{ alignSelf: "flex-start" }} target="_blank" rel="noopener noreferrer">Try the free companion app ↗</a></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="call" style={{ background: "#eaf0f1" }}>
        <div className="stack-mobile container" style={{ paddingTop: "clamp(48px, 8.33vw, 120px)", paddingBottom: "clamp(48px, 8.33vw, 120px)", display: "flex", flexWrap: "wrap", gap: "clamp(28px, 3.33vw, 48px)", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 560px", minWidth: "0" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <p className="ax-label">Work with Rachel</p>
              <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(30px, 3.33vw, 48px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>Invite Rachel to speak, coach or <em>work with your team.</em></h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#3a3e3c" }}>Start with a free 15-minute call, or email Rachel directly.</p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "28px", flexWrap: "wrap" }}><a href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2RBexjQXO8kgQaAkVIM5C3BAKBGg_K4ZLJnW_zFmH2nbrxmlTs8lNwHwKLxD8Hz-PW4-GwVkui" target="_blank" rel="noopener noreferrer" className="ax-btn">Book a free 15-minute call</a><a href="mailto:rachel@apex-educate.co.uk" className="ax-link" style={{ alignSelf: "flex-start" }}>Email Rachel ↗</a></div>
        </div>
      </section>
    </>
  );
}
