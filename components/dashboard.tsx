"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Sparkles, MapPin, Heart, CalendarDays } from "lucide-react";
import { AppShell } from "./app-shell";
import { BoardCard } from "./board-card";
import { boards, memories } from "@/lib/demo-data";

export function Dashboard() {
  const [toast,setToast] = useState("");
  function notify(message:string){setToast(message); window.setTimeout(()=>setToast(""),2400);}
  return <AppShell>
    <div className="topbar"><div><div className="eyebrow">Friday, December 18, 2026</div><h1 className="page-title">Good afternoon, Alex.</h1><p className="subhead">A life is made of little moments. Here's a place to keep them close.</p></div><button className="button" onClick={()=>notify("Board creation is a frontend demo — connect the backend to save it.")}><Plus size={16}/> Create a board</button></div>
    <section className="hero-card"><div className="eyebrow">Your story, still unfolding</div><div className="hero-title">Some moments deserve a place of their own.</div><p className="hero-copy">Gather your memories, the people who were there, and the places that made them matter.</p><div style={{marginTop:18}}><Link className="button" href="/boards/our-story" style={{background:"#f8f6f0",color:"#30382e"}}>Explore your memories <ArrowRight size={15}/></Link></div></section>
    <div className="stat-grid"><div className="stat"><strong>109</strong><span>Memories collected</span></div><div className="stat"><strong>3</strong><span>Boards created</span></div><div className="stat"><strong>6</strong><span>People connected</span></div></div>
    <div className="section-head"><h2 className="section-title">Your memory boards</h2><Link href="/boards/our-story" className="text-link">View all boards ↗</Link></div>
    <div className="board-grid">{boards.map(b=><BoardCard key={b.id} board={b}/>)}</div>
    <div className="two-col" style={{marginTop:30}}>
      <section><div className="section-head" style={{marginTop:0}}><h2 className="section-title">Recently remembered</h2><span className="text-link">Latest first</span></div><div className="memory-list">{memories.map(m=><Link href={`/boards/${m.board==="Our Story"?"our-story":"family-roots"}`} className="memory-row" key={m.id}><img className="memory-thumb" src={m.image} alt="Memory" /><div style={{minWidth:0}}><div className="memory-date">{m.date}</div><div className="memory-title">{m.title}</div><div className="memory-location"><MapPin size={11} style={{display:"inline",verticalAlign:"-2px"}}/> {m.place}</div></div></Link>)}</div></section>
      <aside className="panel"><div className="eyebrow">A little nudge</div><h2 className="section-title" style={{margin:"8px 0"}}>Keep the details.</h2><p className="subhead">The smell of the rain. The song in the car. The thing Grandma said that made everyone laugh.</p><div style={{background:"#f0eee5",borderRadius:12,padding:17,marginTop:20}}><Sparkles size={18} color="#b8755d"/><p className="serif" style={{fontSize:19,lineHeight:1.35,margin:"9px 0 0"}}>“The smallest moments often become the stories we tell the longest.”</p></div><button className="button secondary" style={{marginTop:18,width:"100%"}} onClick={()=>notify("Memory editor is ready for backend integration.")}><Heart size={15}/> Add a memory</button></aside>
    </div>
    {toast&&<div className="toast">{toast}</div>}
  </AppShell>;
}
