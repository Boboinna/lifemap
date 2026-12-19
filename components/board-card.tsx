import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Board } from "@/lib/demo-data";
export function BoardCard({ board }: { board: Board }) {
  return <Link href={`/boards/${board.id}`} className="board-card">
    <div className="board-cover" style={{backgroundImage:`url("${board.cover}")`}}><span className="board-type">{board.type}</span></div>
    <div className="board-body"><div style={{display:"flex",justifyContent:"space-between",gap:8,alignItems:"center"}}><h3 className="board-title">{board.title}</h3><ArrowUpRight size={16} color="#85857b"/></div><div className="board-meta">{board.memories} memories · {board.updated.toLowerCase()}</div><div className="avatar-stack">{board.people.map((p,i)=><span key={p} className="avatar" style={{background:["#e6d8c8","#d8e1d3","#e8d8d5","#e4e0c9"][i%4]}}>{p}</span>)}</div></div>
  </Link>;
}
