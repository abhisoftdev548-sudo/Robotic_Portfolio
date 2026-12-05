import { stack } from "@/data/stack";
import { Icon } from "./Icons";

const items = stack.flatMap((c) => c.items);

function Band({ list, reverse, className }: { list: typeof items; reverse?: boolean; className: string }) {
  return (
    <div className={`marquee absolute -inset-x-[3%] border-y py-4 ${className}`}>
      <div className="marquee-track flex w-max" style={reverse ? { animationDirection: "reverse" } : undefined}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex">
            {list.map((i) => (
              <li key={i.name} className="group flex items-center gap-3 px-7 font-display text-lg">
                <span className="transition-transform duration-300 group-hover:rotate-[360deg] group-hover:scale-150" style={{ color: i.color }}>
                  <Icon path={i.path} className="size-6" />
                </span>{i.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Two crossing bands moving in opposite directions, blurred step by step towards the edges. */
export default function Marquee() {
  return (
    <div aria-hidden="true" className="relative h-52 overflow-hidden">
      <Band list={items} className="top-16 -rotate-3 border-line bg-card" />
      <Band list={[...items].reverse()} reverse className="top-16 rotate-3 border-violet bg-ink" />
      {["left-0", "right-0"].map((side) =>
        ["w-[22%]", "w-[15%]", "w-[9%]", "w-[4%]"].map((w) => (
          <span key={side + w} className={`pointer-events-none absolute inset-y-0 backdrop-blur-[1.5px] ${side} ${w}`} />
        )),
      )}
    </div>
  );
}
