"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookHeart, Compass, House, Mail, Map, Users, Settings, Plus } from "lucide-react";
import { Brand } from "./brand";

const nav = [
  { href:"/", label:"Overview", icon:House },
  { href:"/boards/our-story", label:"My boards", icon:BookHeart },
  { href:"/map", label:"Life map", icon:Map },
  { href:"/postcards", label:"Postcards", icon:Mail },
  { href:"/boards/family-roots", label:"Family stories", icon:Users }
];
export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return <div className="app-shell">
    <aside className="sidebar">
      <Brand />
      <div><div className="nav-label">Your space</div><nav className="nav-list">{nav.map(n => { const Icon=n.icon; const active=n.href==="/" ? path==="/" : path.startsWith(n.href); return <Link key={n.href} href={n.href} className={`nav-link ${active?"active":""}`}><span className="nav-icon"><Icon size={17}/></span>{n.label}</Link>; })}</nav></div>
      <div><div className="nav-label">Manage</div><nav className="nav-list"><a className="nav-link" href="#"><Settings size={17}/> Settings</a><a className="nav-link" href="#"><Compass size={17}/> Discover templates</a></nav></div>
      <div className="sidebar-bottom"><div className="profile-chip"><div className="avatar">AM</div><div><div style={{fontSize:12,fontWeight:700}}>Alex Morgan</div><div style={{fontSize:10,color:"var(--muted)"}}>Personal archive</div></div></div></div>
    </aside>
    <main className="main">{children}</main>
    <nav className="mobile-menu"><Link href="/"><House size={18}/>Home</Link><Link href="/boards/our-story"><BookHeart size={18}/>Boards</Link><Link href="/map"><Map size={18}/>Map</Link><Link href="/postcards"><Mail size={18}/>Postcards</Link></nav>
  </div>;
}
