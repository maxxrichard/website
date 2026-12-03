/**
 * Small line drawings for the research directions, one per icon key of a research area.
 * Ink lines with a single gold accent; purely decorative.
 */
const G: Record<string, React.ReactNode> = {
  // machine learning: points and the curve fitted through them
  analytics: (<>
    <path d="M14 82V14M14 82h68" />
    {[[26, 66], [34, 58], [40, 62], [48, 46], [56, 50], [62, 36], [72, 30], [76, 22]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />)}
    <path className="acc" d="M20 72c18-6 26-22 38-32s16-14 24-20" />
  </>),
  // foundation models: stacked layers
  sparkles: (<>
    <path d="M48 50 16 64l32 14 32-14-32-14Z" />
    <path d="M48 34 16 48l32 14 32-14-32-14Z" />
    <path className="acc" d="M48 18 16 32l32 14 32-14-32-14Z" />
  </>),
  // agentic framework: a model in a loop with its tools
  network: (<>
    <circle className="acc" cx="48" cy="48" r="9" />
    <circle cx="48" cy="14" r="5" /><circle cx="78" cy="66" r="5" /><circle cx="18" cy="66" r="5" />
    <path d="M48 19v20M56 53l17 10M40 53 23 63" />
    <path d="M60 15c14 5 23 18 23 33M73 76c-14 9-33 9-48 0M13 48c0-15 9-28 23-33" strokeDasharray="2 4" />
  </>),
  // pre-training: a sequence of tokens, some masked
  book: (<>
    {[22, 42, 62].map((y, r) => [12, 30, 48, 66].map((x, c) => (
      <rect key={`${x}-${y}`} className={(r + c * 2) % 5 === 2 ? "acc fill" : undefined} x={x} y={y} width="14" height="12" rx="3" />
    )))}
    <path d="M12 84h68" strokeDasharray="2 4" />
  </>),
  // anomaly detection: a steady series with one point that leaves it
  pulse: (<>
    <path d="M8 58h10l5-6 6 10 6-8 6 6 5-4 6-34 6 40 6-8 6 6 5-4h11" />
    <circle className="acc" cx="53" cy="22" r="8" />
  </>),
  // protein folding: a chain that folds back on itself
  flask: (<>
    <path d="M14 22c10-12 24-8 22 4s-16 12-12 24 22 8 26-2 2-24 14-24 16 14 8 24-22 10-20 22 16 12 26 6" />
    <circle cx="14" cy="22" r="3" /><circle className="acc fill" cx="78" cy="76" r="3.5" />
  </>),
  // healthcare: a heartbeat
  medkit: (<>
    <circle cx="48" cy="48" r="36" />
    <path className="acc" d="M16 50h16l5-12 8 26 7-34 6 20h22" />
  </>),
  // sports doping: a sample vial
  fitness: (<>
    <path d="M36 12h24M40 12v62a8 8 0 0 0 16 0V12" />
    <path className="acc fill" d="M40 46h16v28a8 8 0 0 1-16 0V46Z" />
    <path d="M66 30h12M66 44h8M66 58h12" />
  </>),
  chat: (<>
    <path d="M14 20h68v44H44L28 78V64H14V20Z" />
    <path className="acc" d="M28 36h40M28 48h26" />
  </>),
};

export default function DirectionGlyph({ name }: { name?: string | null }) {
  const body = (name && G[name]) || null;
  if (!body) return null;
  return (
    <svg className="glyph" viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {body}
    </svg>
  );
}
