"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { boards, memories } from "@/lib/demo-data";
import { ArrowLeft, MapPin, Users, Clock3, Plus, Play, GitBranch, Images } from "lucide-react";

export default function BoardPage() {
  const { id } = useParams<{id:string}>();
  const board = boards.find(b=>b.id===id) || boards[0];
  const items = memories.filter(m=>m.board===board.title || board.id==="our-story");
  return <AppShell>
    <div className="topbar"><div><Link href="/" className="text-link"><ArrowLeft size={13} style={{display:"inline",verticalAlign:"-2px"}}/> Back to overview</Link><div className="eyebrow" style={{marginTop:18}}>{board.type} board</div><h1 className="page-title">{board.title}</h1><p className="subhead">{board.description}</p></div><button className="button"><Plus size={15}/> Add memory</button></div>
    <div className="hero-card" style={{backgroundImage:`linear-gradient(100deg,rgba(31,40,32,.78),rgba(40,43,34,.2)),url("${board.cover}")`,minHeight:190}}><div className="eyebrow">A collection of moments</div><div className="hero-title" style={{fontSize:32}}>{board.title}</div><p className="hero-copy">{board.memories} memories · {board.people.length} people</p></div>
    <div className="section-head"><h2 className="section-title">Explore this board</h2><span className="pill">Private to invited people</span></div>
    <div className="board-grid" style={{gridTemplateColumns:"repeat(4,minmax(0,1fr))"}}>
      {[["Story","Read memories as a narrative",Images],["Timeline","Follow the moments over time",Clock3],["Map","Visit the places in your story",MapPin],["Family tree","See how your people connect",GitBranch]].map(([title,desc,Icon]:any)=><div className="panel" key={title}><Icon size={20} color="#7e907c"/><h3 className="board-title" style={{marginTop:13}}>{title}</h3><p className="subhead">{desc}</p></div>)}
    </div>
    <div className="section-head"><h2 className="section-title">Memories in this board</h2><button className="button secondary small"><Play size={13}/> Play Life Replay</button></div>
    <div className="memory-list">{items.map(m=><article className="memory-row" key={m.id}><img className="memory-thumb" src={m.image} alt={m.title}/><div><div className="memory-date">{m.date}</div><div className="memory-title">{m.title}</div><div className="memory-location"><MapPin size={11} style={{display:"inline"}}/> {m.place}</div><p className="subhead">{m.story}</p></div></article>)}</div>
    {board.type==="Family"&&<div className="panel" style={{marginTop:24}}><h2 className="section-title">Family tree</h2><p className="subhead">Family profiles and relationships will appear here when the family module is connected.</p><div style={{display:"flex",justifyContent:"center",gap:18,marginTop:24,flexWrap:"wrap"}}>{["Grandparents","Parents","Children"].map(x=><div className="stat" key={x}><strong style={{fontSize:19}}>{x}</strong><span>Family generation</span></div>)}</div></div>}
  </AppShell>;
}
