"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { Icon } from "./icons";

const nav = [
  { href: "/", label: "Dashboard", icon: "dashboard" },
  { href: "/projects", label: "Projects", icon: "folder" },
  { href: "/tasks", label: "My Tasks", icon: "tasks" },
  { href: "/categories", label: "Categories", icon: "category" },
];

function NavigationItems({ pathname, onNavigate }) {
  return (
    <nav className="nav" aria-label="Navigasi utama">
      {nav.map((item) => {
        const active = pathname
          ? item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href)
          : false;
        return (
          <Link key={item.href} href={item.href} className={`nav-item ${active ? "active" : ""}`} onClick={onNavigate}>
            <Icon name={item.icon}/>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function ActiveNavigation({ onNavigate }) {
  const pathname = usePathname();
  return <NavigationItems pathname={pathname} onNavigate={onNavigate}/>;
}

export function AppShell({ title, children }) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <Link href="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark"><Icon name="check" size={18}/></span>
          TeamFlow
        </Link>
        <Suspense fallback={<NavigationItems pathname={null} onNavigate={closeMenu}/>}>
          <ActiveNavigation onNavigate={closeMenu}/>
        </Suspense>
        <Link href="/profile" className="sidebar-profile">
          <span className="avatar">JD</span>
          <span className="profile-copy">
            <strong>John Doe</strong>
            <span>Member</span>
          </span>
        </Link>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label="Buka menu"><Icon name="menu"/></button>
            <span className="topbar-title">{title}</span>
          </div>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Notifikasi"><Icon name="bell" size={18}/></button>
            <Link href="/profile" className="avatar" aria-label="Profil">JD</Link>
          </div>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
