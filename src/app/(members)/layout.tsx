import Link from "next/link";
import { requireUser, initials } from "@/lib/auth";
import { logout } from "@/app/(site)/login/actions";
import styles from "./members.module.css";

// Every page in the member area needs a logged-in user.
export default async function MembersLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <>
      <header className={styles.header}>
        <nav aria-label="Members" className={`container ${styles.nav}`}>
          <div className={styles.brand}>
            <Link href="/learning" className={styles.logo} aria-label="My learning">
            <img src="/images/apex-mark.png" alt="" width={40} height={23} style={{ display: "block" }} />
            <span className={styles.logoText}>Apex Educate</span>
          </Link>
            <span className={styles.badge}>Members</span>
          </div>
          <div className={styles.links}>
            <Link href="/learning">My Learning</Link>
            <Link href="/account">Account</Link>
            <a href="mailto:admin@apex-educate.co.uk">Help</a>
          </div>
          <div className={styles.right}>
            <Link href="/" className={styles.back}>Back to website</Link>
            <Link href="/account" aria-label="Your account" className={styles.avatar}>{initials(user.name, user.email)}</Link>
          </div>
        </nav>
      </header>
      <main id="main" className="bg-cream" style={{ minHeight: "70vh" }}>{children}</main>
      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <span>Need help? Email <a href="mailto:admin@apex-educate.co.uk">admin@apex-educate.co.uk</a></span>
          <span className={styles.footerLinks}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Licence terms</Link>
            <form action={logout}><button type="submit" className={styles.logout}>Log out</button></form>
          </span>
        </div>
      </footer>
    </>
  );
}
