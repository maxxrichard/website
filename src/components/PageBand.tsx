import CountUp from "./CountUp";

export type BandStat = { label: string; value: number; suffix?: string };

/** The dark opener of every inner page: a large title, an optional lead, facts and an aside. */
export default function PageBand({ title, children, stats, aside, before }: { title: string; children?: React.ReactNode; stats?: BandStat[]; aside?: React.ReactNode; before?: React.ReactNode }) {
  return (
    <section className="band dark">
      <div className="wrap grid12 items-end gap-y-10">
        <div className={`enter col-span-12 min-w-0 ${aside ? "lg:col-span-7" : "lg:col-span-9"}`}>
          {before}
          <h1 className="t-h1">{title}</h1>
          {children}
        </div>
        {aside && <div className="enter-late col-span-12 min-w-0 lg:col-span-4 lg:col-start-9">{aside}</div>}
        {stats && stats.length > 0 && (
          <dl className="band-stats enter-late col-span-12 !mt-0">
            {stats.map((s) => (
              <div className="band-stat flex flex-col-reverse" key={s.label}>
                <dt>{s.label}</dt>
                <dd><CountUp value={s.value} suffix={s.suffix} /></dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
