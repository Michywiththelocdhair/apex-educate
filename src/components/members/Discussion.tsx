import { addPost } from "@/lib/discussion-actions";
import { postsIn, spaces, type SpaceId } from "@/lib/discussion";
import { initials } from "@/lib/auth";
import { SubmitButton } from "@/components/ui/SubmitButton";

const ago = (d: Date) => {
  const days = Math.floor((Date.now() - d.getTime()) / 864e5);
  if (days < 1) return "today";
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;
  if (days < 35) return `${Math.floor(days / 7)} week${days >= 14 ? "s" : ""} ago`;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

function Avatar({ name, admin }: { name: string; admin: boolean }) {
  return <span aria-hidden="true" style={{ flex: "0 0 40px", height: 40, borderRadius: "50%", background: admin ? "var(--navy)" : "var(--pale)", color: admin ? "#fff" : "var(--navy)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{initials(name || "?", "?")}</span>;
}

export async function DiscussionBoard({ space }: { space: SpaceId }) {
  const cfg = spaces[space];
  const posts = await postsIn(space);
  return (
    <div className="stack" style={{ ["--gap" as string]: "20px" }}>
      <details className="card" style={{ padding: 24 }}>
        <summary className="btn" style={{ alignSelf: "flex-start", listStyle: "none" }}>Start a post</summary>
        <form action={addPost} className="stack" style={{ ["--gap" as string]: "16px", paddingTop: 20 }}>
          <input type="hidden" name="space" value={space} />
          <div className="field"><label htmlFor="title">Title</label><input id="title" name="title" className="input" required maxLength={160} /></div>
          <div className="field"><label htmlFor="body">Your post</label><textarea id="body" name="body" className="textarea" rows={5} required /></div>
          <div className="field"><label htmlFor="topic">Topic</label><select id="topic" name="topic" className="select">{cfg.topics.map((t) => <option key={t}>{t}</option>)}</select></div>
          <div><SubmitButton className="btn" pendingText="Posting…">Post</SubmitButton></div>
        </form>
      </details>
      {posts.length === 0 && <p className="p">No posts yet. Be the first to start a conversation.</p>}
      {posts.map(({ post, author, replies }) => (
        <article key={post.id} className="card" style={{ padding: 24, gap: 12 }}>
          <div style={{ display: "flex", gap: 14 }}>
            <Avatar name={author.name} admin={author.isAdmin} />
            <div className="stack" style={{ ["--gap" as string]: "4px", minWidth: 0 }}>
              {post.title && <h3 className="h3" style={{ fontSize: 20 }}>{post.title}</h3>}
              <span className="small">{author.name || "Member"}{author.organisation ? `, ${author.organisation}` : ""} · {ago(post.createdAt)}{post.topic ? ` · ${post.topic}` : ""}</span>
            </div>
          </div>
          <p className="p" style={{ whiteSpace: "pre-wrap" }}>{post.body}</p>
          <details>
            <summary className="small" style={{ cursor: "pointer" }}>{replies.length} {replies.length === 1 ? "reply" : "replies"}{replies.some((r) => r.author.isAdmin) ? " · Rachel replied" : ""}</summary>
            <div className="stack" style={{ ["--gap" as string]: "14px", paddingTop: 14, paddingLeft: 18, borderLeft: "2px solid var(--line)", marginTop: 10 }}>
              {replies.map((r) => (
                <div key={r.post.id} style={{ display: "flex", gap: 12 }}>
                  <Avatar name={r.author.name} admin={r.author.isAdmin} />
                  <div className="stack" style={{ ["--gap" as string]: "4px" }}>
                    <span className="small">{r.author.name || "Member"}{r.author.isAdmin ? " · Apex Educate" : r.author.organisation ? `, ${r.author.organisation}` : ""} · {ago(r.post.createdAt)}</span>
                    <p className="p" style={{ whiteSpace: "pre-wrap" }}>{r.post.body}</p>
                  </div>
                </div>
              ))}
              <form action={addPost} className="stack" style={{ ["--gap" as string]: "10px" }}>
                <input type="hidden" name="space" value={space} />
                <input type="hidden" name="parentId" value={post.id} />
                <label htmlFor={`reply-${post.id}`} className="sr-only">Your reply</label>
                <textarea id={`reply-${post.id}`} name="body" className="textarea" rows={3} required placeholder="Write a reply" />
                <div><SubmitButton className="btn btn--outline" pendingText="Sending…">Reply</SubmitButton></div>
              </form>
            </div>
          </details>
        </article>
      ))}
    </div>
  );
}

export function Guidelines({ who }: { who: string }) {
  return (
    <aside className="card card--cream" style={{ padding: 24, gap: 12 }}>
      <p className="eyebrow">Guidelines</p>
      <ul className="ticks" style={{ fontSize: 15 }}>
        <li>Only {who} and the Apex team can see this space.</li>
        <li>Keep pupils, staff and families anonymous. No names or identifying details.</li>
        <li>Be generous and respectful. Challenge ideas, not people.</li>
        <li>Something sensitive? Email Rachel instead.</li>
      </ul>
    </aside>
  );
}
