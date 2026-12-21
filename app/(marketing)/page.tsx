import { ButtonLink } from "@/components/ui/button";
import Polaroid from "@/components/ui/polaroid";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({ path: "/", absoluteTitle: true });

const steps = [
  { title: "Pin it", text: "Write a note, add a photo, drop a pin.", g: "linear-gradient(#cfe3b0,#4f7d4e)" },
  { title: "Thread it", text: "Memories link in time order into a route.", g: "linear-gradient(#f2d0d6,#c9788c)" },
  { title: "Replay it", text: "Press play and watch the story walk across the map.", g: "linear-gradient(#f7c978,#2f5d6b)" },
];

export default function Page() {
  return (
    <>
      <section className="mx-auto grid max-w-[1150px] items-center gap-10 px-[5vw] py-[70px] md:min-h-[82vh] md:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 className="font-display text-[clamp(42px,6.4vw,84px)] leading-none">Your memories, strung into a story.</h1>
          <p className="mt-5 max-w-[46ch] text-[19px]">Pin the places. Pull the thread. Keep the people who were there, then replay it all like a journey you can walk through together.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/signup">Start your story</ButtonLink>
            <ButtonLink href="/demo" variant="outline">Try the demo</ButtonLink>
          </div>
        </div>
        <div className="relative mx-auto aspect-[1/1.05] w-full max-w-[560px]" aria-label="Scrapbook collage">
          <svg viewBox="0 0 400 420" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full"><path d="M90 60C190 10 270 130 310 170S190 280 110 320 250 400 330 360" fill="none" stroke="#b3342b" strokeWidth="2.5" strokeDasharray="6 5" /></svg>
          <Polaroid pin caption="Lisbon, first night" gradient="linear-gradient(#f7c978,#e8836b)" width="w-[40%] min-w-[130px] max-w-[230px]" className="absolute top-[1%] left-0 -rotate-6" />
          <Polaroid pin caption="Kyoto after dark" gradient="linear-gradient(#2b2a3a,#6d8fc4)" width="w-[40%] min-w-[130px] max-w-[230px]" className="absolute top-[18%] right-0 rotate-[5deg]" />
          <Polaroid pin caption="Banff, snowed in" gradient="linear-gradient(#b9d6ee,#3d5a80)" width="w-[40%] min-w-[130px] max-w-[230px]" className="absolute top-[52%] left-[6%] rotate-3" />
        </div>
      </section>

      <section id="how" className="mx-auto max-w-[1150px] px-[5vw] py-[70px]">
        <h2 className="mb-8 text-center font-display text-4xl">Three small steps, one big story</h2>
        <div className="grid gap-7 text-center md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title}>
              <Polaroid caption={s.title} gradient={s.g} width="w-[min(240px,100%)]" className="mx-auto mb-3.5" />
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 border-2 border-dashed border-soft bg-paper px-4 py-3 text-[15px]"><b>Placeholder.</b> The journey replay and postcard maker for this page are in the working demo.</p>
      </section>
    </>
  );
}
