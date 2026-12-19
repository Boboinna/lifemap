import Image from "next/image";
export function Brand({ compact = false }: { compact?: boolean }) {
  return <div className="brand"><Image src="/brand/lifemap-mark.svg" alt="LifeMap" width={37} height={37} priority /><div><div className="brand-name">LifeMap</div>{!compact && <div className="brand-tag">Every life has a story</div>}</div></div>;
}
