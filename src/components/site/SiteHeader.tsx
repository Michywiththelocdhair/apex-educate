"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, contact } from "./nav";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the page changes.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <a href={contact.bookSite} className={styles.banner} target="_blank" rel="noopener noreferrer">
        <span className={styles.bannerLabel}>New book</span> · <em>Because Someone Believed</em> is out now ↗
      </a>
      <header className={styles.header}>
        <nav aria-label="Main" className={`container ${styles.nav}`}>
          <Link href="/" className={styles.logo} aria-label="Apex Educate home">
            <img src="/images/apex-mark.png" alt="" width={48} height={28} className={styles.logoMark} />
            <span className={styles.logoText}><span>Apex</span><span>Educate</span></span>
          </Link>
          <div className={styles.links}>
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} className={styles.link} aria-current={pathname.startsWith(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className={styles.actions}>
            <Link href="/login" className={styles.login}>Log in</Link>
            <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className={styles.book}>Book a free call</a>
          </div>
          <button type="button" className={styles.menuButton} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>
        {open && (
          <div id="mobile-menu" className={styles.mobileMenu}>
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} className={styles.mobileLink}>{item.label}</Link>
            ))}
            <Link href="/login" className={styles.mobileLink}>Log in</Link>
            <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn--full" style={{ marginTop: 12 }}>Book a free call</a>
          </div>
        )}
      </header>
    </>
  );
}
