import MockFrame from "../ui/MockFrame";

const TEXT = {
  es: { title: "Cámara en vivo", tag: "persona registrada", blink: "Parpadeo (liveness)", detected: "detectado", attendance: "Asistencia · entrada" },
  en: { title: "Live camera", tag: "registered person", blink: "Blink (liveness)", detected: "detected", attendance: "Attendance · check-in" },
};

// Malla de anillos concéntricos que sugiere los landmarks de un rostro.
const RINGS = [[38, 52, 30], [29, 40, 22], [19, 27, 16], [9, 13, 9]].map(([rx, ry, count], ring) =>
  Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    return { id: `${ring}-${i}`, x: 100 + rx * Math.cos(angle), y: 75 + ry * Math.sin(angle) };
  })
);

const EDGES = RINGS.flatMap((ring, r) =>
  ring.flatMap((point, i) => {
    const next = ring[(i + 1) % ring.length];
    const edges = [{ id: `${point.id}-n`, from: point, to: next }];
    const inner = RINGS[r + 1];
    if (inner) {
      edges.push({ id: `${point.id}-i`, from: point, to: inner[Math.round((i / ring.length) * inner.length) % inner.length] });
    }
    return edges;
  })
);

export default function FaceMock({ lang, badge }) {
  const t = TEXT[lang];
  return (
    <MockFrame title={t.title} badge={badge}>
      <div className="relative overflow-hidden rounded border border-stone-700/70 bg-stone-950">
        <svg viewBox="0 0 200 150" className="block w-full h-auto">
          <g className="stroke-stone-700" strokeWidth="0.4">
            {EDGES.map(({ id, from, to }) => (
              <line key={id} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
            ))}
          </g>
          <g className="fill-stone-400">
            {RINGS.flat().map((p) => (
              <circle key={p.id} cx={p.x} cy={p.y} r="0.9" />
            ))}
            <circle cx="86" cy="62" r="2.5" />
            <circle cx="114" cy="62" r="2.5" />
          </g>
          <path d="M52 30V16h14M134 16h14v14M148 120v14h-14M66 134H52v-14" fill="none" strokeWidth="1.2" className="stroke-green-400" />
        </svg>
        <span className="scan-line absolute inset-x-0 h-px bg-green-400 opacity-60" />
        <span className="absolute bottom-3 left-3 rounded border border-current bg-stone-950 px-2 py-0.5 font-mono text-xs text-green-400">{t.tag}</span>
      </div>
      <ul className="mt-3 space-y-2 text-sm text-stone-200">
        <li className="flex justify-between gap-3"><span>{t.blink}</span><span className="text-green-400">{t.detected}</span></li>
        <li className="flex justify-between gap-3"><span>{t.attendance}</span><span className="tabular-nums">09:02</span></li>
      </ul>
    </MockFrame>
  );
}
