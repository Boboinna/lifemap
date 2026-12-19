"use client";
import { AppShell } from "@/components/app-shell";
import { MapPin, SlidersHorizontal } from "lucide-react";
export default function MapPage() {
  return <AppShell><div className="topbar"><div><div className="eyebrow">Everywhere your story has been</div><h1 className="page-title">Your life, on the map.</h1><p className="subhead">Explore the places connected to your memories.</p></div><button className="button secondary"><SlidersHorizontal size={15}/> Filter memories</button></div>
    <div className="panel"><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div><h2 className="section-title">Kenya & beyond</h2><p className="subhead">Demo map preview · 12 locations</p></div><span className="pill">All boards</span></div>
      <div className="map-preview" style={{minHeight:500}}><span className="map-pin" style={{left:"25%",top:"35%"}}/><span className="map-pin" style={{left:"52%",top:"25%"}}/><span className="map-pin" style={{left:"68%",top:"62%"}}/><span className="map-pin" style={{left:"38%",top:"70%"}}/><span className="map-pin" style={{left:"78%",top:"38%"}}/><div style={{position:"absolute",bottom:18,left:18,zIndex:2,background:"#fffefa",padding:"12px 15px",borderRadius:10,boxShadow:"var(--shadow)"}}><strong style={{fontSize:12}}>Memories near Nairobi</strong><div className="subhead">5 stories · 3 boards</div></div></div>
      <p className="subhead" style={{marginTop:14}}><MapPin size={13} style={{display:"inline",verticalAlign:"-2px"}}/> This is a visual placeholder. The production map will use Leaflet with coordinates saved on each memory.</p>
    </div>
  </AppShell>;
}
