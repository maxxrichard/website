/**
 * Line drawings for the research directions, one per icon key of a research area.
 * Ink lines with gold accents on a 200 x 140 canvas; purely decorative.
 */
const T = ({ x, y, on }: { x: number; y: number; on?: boolean }) => <rect className={on ? "acc fill" : undefined} x={x} y={y} width="18" height="12" rx="3" />;
const rhombus = (cy: number) => `M70 ${cy - 16} 26 ${cy} 70 ${cy + 16} 114 ${cy}Z`;

const G: Record<string, React.ReactNode> = {
  // machine learning: observations, the fitted curve and its uncertainty band
  analytics: (<>
    <path className="soft" d="M30 94c38-8 58-46 88-58s48-20 62-24l2 26c-12 4-28 10-58 22s-52 54-92 60Z" />
    <path d="M24 16v104h160" />
    {[[36, 104], [46, 96], [54, 106], [64, 90], [72, 96], [82, 76], [90, 84], [100, 62], [110, 66], [120, 50], [132, 52], [142, 38], [156, 36], [170, 24]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" />)}
    <path className="acc" d="M30 108C70 100 90 60 120 48s50-22 62-26" />
    <path d="M30 94c38-8 58-46 88-58s48-20 62-24M32 120c40-6 62-48 92-60s46-18 58-22" strokeDasharray="2 5" />
  </>),
  // foundation models: one stack of layers serving several tasks
  sparkles: (<>
    <path d={rhombus(100)} /><path d={rhombus(80)} /><path d={rhombus(60)} />
    <path className="acc" d={rhombus(40)} />
    <path d="M120 66c16 0 12-31 28-31M120 70h28M120 74c16 0 12 31 28 31" />
    <rect x="150" y="24" width="32" height="22" rx="5" />
    <rect className="acc fill" x="150" y="59" width="32" height="22" rx="5" />
    <rect x="150" y="94" width="32" height="22" rx="5" />
  </>),
  // agentic framework: a model that plans, calls its tools and checks the result
  network: (<>
    <circle className="acc fill" cx="100" cy="70" r="15" />
    <rect x="24" y="22" width="34" height="26" rx="6" /><rect x="142" y="22" width="34" height="26" rx="6" /><rect x="83" y="108" width="34" height="24" rx="6" />
    <path d="M58 42l29 19M142 42l-29 19M100 85v23" />
    <path d="M32 35h18M32 41h10M150 31l7 7 11-12M92 120h16" />
    <path d="M70 18c18-8 42-8 60 0M186 58c2 26-16 50-56 62M70 120C30 108 12 84 14 58" strokeDasharray="2 5" />
    <path d="M124 14l7 4-4 7" />
  </>),
  // pre-training: sequences with masked tokens, and the loss coming down
  book: (<>
    {[18, 38, 58].map((y, r) => [16, 40, 64, 88, 112, 136, 160].map((x, c) => <T key={`${x}-${y}`} x={x} y={y} on={(c + r * 3) % 4 === 1} />))}
    <path d="M16 84v40h168" />
    <path className="acc" d="M20 88c16 24 44 30 84 32s60 1 76 1" />
  </>),
  // anomaly detection: a series inside its expected band, and the one point that leaves it
  pulse: (<>
    <rect className="soft" x="12" y="52" width="176" height="46" />
    <path d="M12 52h176M12 98h176" strokeDasharray="2 5" />
    <path d="M12 76l12-6 12 10 12-12 12 10 12-6 12 10 12-12 12 6 12-10 8-48 8 62 12-8 12 6 12-8 16 4" />
    <circle className="acc" cx="128" cy="18" r="10" />
  </>),
  // protein folding: an open chain becomes a folded one
  flask: (<>
    <path d="M14 78l14-12 14 14 14-14 14 12" />
    {[[14, 78], [28, 66], [42, 80], [56, 66], [70, 78]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.5" fill="var(--bg)" />)}
    <path d="M84 72h20m-7-7 7 7-7 7" />
    <path d="M120 30c20-12 44 0 38 16s-34 4-36 22 20 24 36 14 10-34 24-30 10 30-4 42-36 4-44 14 6 20 20 18" />
    <circle cx="120" cy="30" r="4.5" fill="var(--bg)" />
    <circle className="acc fill" cx="154" cy="126" r="5.5" />
  </>),
  // healthcare: a signal over time and the irregular visits it is sampled at
  medkit: (<>
    <path className="soft" d="M14 58h26l8-16 12 40 12-58 10 46 8-12h26l6-8 8 16 6-8h50v54H14Z" />
    <path className="acc" d="M14 58h26l8-16 12 40 12-58 10 46 8-12h26l6-8 8 16 6-8h50" />
    <path d="M14 112h172" />
    {[26, 52, 70, 112, 130, 172].map((x) => <circle key={x} cx={x} cy="112" r="4" fill="var(--bg)" />)}
    <path d="M26 104V70M52 104V70M70 104V86M112 104V70M130 104V70M172 104V70" strokeDasharray="2 5" />
  </>),
  // sports doping: a sample and the athlete's profile with one value out of range
  fitness: (<>
    <path d="M24 18h34M30 18v86a11 11 0 0 0 22 0V18" />
    <path className="acc fill" d="M30 64h22v40a11 11 0 0 1-22 0V64Z" />
    <rect className="soft" x="80" y="50" width="108" height="48" />
    <path d="M80 50h108M80 98h108" strokeDasharray="2 5" />
    <path d="M88 78l16-6 16 10 16-10 16-44 16 50 16-4" />
    {[[88, 78], [104, 72], [120, 82], [136, 72], [168, 78], [184, 74]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" fill="var(--bg)" />)}
    <circle className="acc fill" cx="152" cy="28" r="5" />
  </>),
// multimodal learning: an image, a time series and text merged into one representation
  chat: (<>
    <rect x="14" y="12" width="46" height="32" rx="6" /><path d="M20 38l10-12 8 8 6-5 10 9" /><circle cx="48" cy="21" r="3" />
    <rect x="14" y="54" width="46" height="32" rx="6" /><path d="M20 74l6-6 6 8 6-12 6 8 8-6" />
    <rect x="14" y="96" width="46" height="32" rx="6" /><path d="M22 106h30M22 113h22M22 120h26" />
    <path d="M60 28c26 0 22 36 44 40M60 70h44M60 112c26 0 22-36 44-40" />
    <circle className="acc fill" cx="120" cy="70" r="16" />
    <path d="M136 70h14m-6-6 6 6-6 6" />
    <rect className="soft" x="156" y="40" width="32" height="60" rx="6" /><rect x="156" y="40" width="32" height="60" rx="6" />
    <path d="M164 54h16M164 64h16M164 74h10M164 84h14" />
  </>),
};

export default function DirectionGlyph({ name }: { name?: string | null }) {
  const body = (name && G[name]) || null;
  if (!body) return null;
  return (
    <svg className="glyph" viewBox="0 0 200 140" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {body}
    </svg>
  );
}
