import { Activity, ChartNoAxesCombined } from 'lucide-react';

/**
 * ProjectVisual renders authentic project output screenshots where available,
 * or original dark-mode architectural / telemetry diagrams tailored to each system.
 */
export default function ProjectVisual({ project }) {
  if (project.visualType === 'image' && project.image) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#191614]">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121110]/80 via-transparent to-[#121110]/20" />
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-white/85">
          <span className="border border-lime/40 bg-[#121110]/85 px-2.5 py-1 text-lime">
            VERIFIED OUTPUT
          </span>
          <span className="bg-[#121110]/80 px-2.5 py-1 text-white/70">
            {project.status.toUpperCase()}
          </span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'swifttrack') {
    const actors = [
      { name: 'MERCHANT', detail: 'Rate calc · Barcode labels' },
      { name: 'HUB MANAGER', detail: 'Warehouse queue · Transit' },
      { name: 'DELIVERY AGENT', detail: 'Dispatch · Status updates' },
      { name: 'CUSTOMER', detail: 'Live tracking · Orders' },
      { name: 'ADMIN', detail: 'Pricing · Revenue reports' },
    ];
    return (
      <div className="tech-grid-bg relative flex h-full w-full flex-col justify-between bg-[#171412] p-6 sm:p-8">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-muted">
          <span>SYSTEM TOPOLOGY // NESTJS + SQLITE</span>
          <span className="text-lime">5 ACTORS</span>
        </div>

        <div className="my-auto grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {actors.map((actor, idx) => (
            <div
              key={actor.name}
              className={`border border-white/12 bg-[#1C1917]/90 p-3 transition-colors group-hover:border-lime/35 ${
                idx === 4 ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-lime">
                <span>{actor.name}</span>
                <span className="text-white/30">0{idx + 1}</span>
              </div>
              <div className="mt-1 text-xs text-white/75">{actor.detail}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-white/60">
          <span>REST API · AUTH · PAYMENTS</span>
          <span className="text-lime">TEAM 38_TRANSITCODERS</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'questions' || project.visualType === 'anomaly') {
    const questions = project.visualType === 'questions';
    const rows = questions
      ? [['Reference answers', 76], ['Extracted answers', 68]]
      : [['99th percentile', 0.229], ['90th percentile', 0.364]];

    return (
      <div className="tech-grid-bg flex h-full flex-col justify-between gap-8 bg-[#171412] p-5 sm:p-8">
        <div className="font-mono text-[11px] tracking-[0.18em] text-lime">
          {questions ? 'NCERT // 50 HINDI PASSAGES' : 'MVTEC AD // 15 CATEGORIES'}
        </div>
        <div>
          <div className="font-display text-xl font-bold sm:text-3xl">
            {questions ? 'Valid questions' : 'Mean F1 by threshold'}
          </div>
          {rows.map(([label, value], i) => (
            <div key={label} className="mt-5">
              <div className="mb-2 flex justify-between font-mono text-xs sm:text-sm">
                <span>{label}</span>
                <span>{value}{questions && '%'}</span>
              </div>
              <div className="h-3 bg-white/10 sm:h-5">
                <div
                  className={i === 0 ? 'h-full bg-white/60' : 'h-full bg-lime'}
                  style={{ width: `${questions ? value : value * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-3 font-mono text-xs text-muted">
          {questions ? 'Automated evaluation of generated questions' : 'Cutoffs based on validation reconstruction errors'}
        </div>
      </div>
    );
  }

  if (project.visualType === 'revision') {
    return (
      <div className="tech-grid-bg flex h-full flex-col justify-between gap-8 bg-[#171412] p-5 sm:p-8">
        <div className="font-mono text-[11px] tracking-[0.18em] text-lime">REVISION SCHEDULE</div>
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {[1, 3, 7].map((days) => (
            <div key={days} className="border border-white/15 bg-charcoal py-6 text-center">
              <div className="font-display text-3xl font-extrabold text-lime sm:text-6xl">{days}</div>
              <div className="mt-3 font-mono text-xs text-muted">{days === 1 ? 'DAY' : 'DAYS'}</div>
            </div>
          ))}
        </div>
        <div className="flex justify-between gap-3 border-t border-white/10 pt-3 font-mono text-xs text-muted">
          <span>Lower confidence</span>
          <span className="text-lime">→</span>
          <span>Higher confidence</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'analytics' || project.visualType === 'monitor') {
    const analytics = project.visualType === 'analytics';
    const rows = analytics
      ? [['Language share', '% of code bytes'], ['Top repositories', 'Ranked by stars'], ['New repositories', 'Grouped by year']]
      : [['Website checks', 'Every 60 seconds'], ['Outage & recovery', 'Telegram alerts'], ['SSL expiration', '7-day warning']];

    return (
      <div className="tech-grid-bg flex h-full flex-col justify-center gap-6 bg-[#171412] p-5 sm:p-8">
        <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-lime">
          {analytics ? <ChartNoAxesCombined /> : <Activity />}
          {analytics ? 'GITHUB REPOSITORY ANALYSIS' : 'CLOUDPULSE MONITORING'}
        </div>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {rows.map(([name, detail]) => (
            <div key={name} className="flex items-center justify-between gap-4 py-4 sm:py-6">
              <span className="font-display text-sm font-bold sm:text-xl">{name}</span>
              <span className="text-right font-mono text-xs text-muted sm:text-sm">{detail}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.visualType === 'collegenator') {
    return (
      <div className="tech-grid-bg relative flex h-full w-full flex-col justify-between bg-[#171412] p-6 sm:p-8">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-muted">
          <span>ADAPTIVE M-WAY DECISION ENGINE</span>
          <span className="text-lime">FASTAPI // LIVE</span>
        </div>

        <div className="my-auto py-3">
          <svg
            viewBox="0 0 420 180"
            className="w-full"
            role="img"
            aria-label="M-Way decision tree traversal schematic"
          >
            {/* Edges */}
            <line x1="210" y1="30" x2="90" y2="90" stroke="rgba(250,247,242,0.2)" strokeWidth="1.5" />
            <line x1="210" y1="30" x2="210" y2="90" stroke="#F08A4B" strokeWidth="2" />
            <line x1="210" y1="30" x2="330" y2="90" stroke="rgba(250,247,242,0.2)" strokeWidth="1.5" />
            <line x1="210" y1="90" x2="155" y2="150" stroke="rgba(250,247,242,0.2)" strokeWidth="1.5" />
            <line x1="210" y1="90" x2="265" y2="150" stroke="#F08A4B" strokeWidth="2" />

            {/* Root */}
            <rect x="145" y="12" width="130" height="30" fill="#1C1917" stroke="#F08A4B" strokeWidth="1.5" />
            <text x="210" y="31" fill="#FAF7F2" fontSize="10" fontFamily="monospace" textAnchor="middle">
              ROOT ATTRIBUTE SPLIT
            </text>

            {/* Level 1 */}
            <rect x="42" y="75" width="96" height="28" fill="#1C1917" stroke="rgba(250,247,242,0.25)" />
            <text x="90" y="93" fill="#A8A29E" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
              BRANCH A
            </text>

            <rect x="155" y="75" width="110" height="28" fill="#26221F" stroke="#F08A4B" strokeWidth="1.5" />
            <text x="210" y="93" fill="#F08A4B" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
              PRUNED SUBSET
            </text>

            <rect x="282" y="75" width="96" height="28" fill="#1C1917" stroke="rgba(250,247,242,0.25)" />
            <text x="330" y="93" fill="#A8A29E" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
              BRANCH C
            </text>

            {/* Leaf */}
            <rect x="108" y="136" width="94" height="26" fill="#1C1917" stroke="rgba(250,247,242,0.25)" />
            <text x="155" y="153" fill="#A8A29E" fontSize="9" fontFamily="monospace" textAnchor="middle">
              CANDIDATE N
            </text>

            <rect x="218" y="136" width="98" height="26" fill="#F08A4B" />
            <text x="267" y="153" fill="#121110" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
              MATCH FOUND
            </text>
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-white/60">
          <span>PANDAS · NORMALIZATION · TRAVERSAL</span>
          <span className="text-lime">CLASS OF 2028</span>
        </div>
      </div>
    );
  }

  // vision-suite (Face to Place + GestureControl)
  return (
    <div className="tech-grid-bg relative flex h-full w-full flex-col justify-between bg-[#171412] p-6 sm:p-8">
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-muted">
        <span>REAL-TIME CV SUITE // EPOCH CLUB</span>
        <span className="text-lime">OPENCV · DEEPFACE · MEDIAPIPE</span>
      </div>

      <div className="my-auto grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="border border-white/15 bg-[#1C1917] p-4 transition-colors group-hover:border-lime/40">
          <div className="font-mono text-[11px] tracking-widest text-lime">01 // FACE TO PLACE</div>
          <div className="mt-2 font-display text-lg font-bold text-white">Face or QR scan</div>
          <p className="mt-2 text-xs leading-relaxed text-white/70">
            Real-time facial recognition via DeepFace paired with Pyzbar QR decoding and CSV attendance verification.
          </p>
        </div>

        <div className="border border-white/15 bg-[#1C1917] p-4 transition-colors group-hover:border-lime/40">
          <div className="font-mono text-[11px] tracking-widest text-lime">02 // GESTURE CONTROL</div>
          <div className="mt-2 font-display text-lg font-bold text-white">21-Point Hand Tracking</div>
          <p className="mt-2 text-xs leading-relaxed text-white/70">
            MediaPipe landmark capture and gesture dataset augmentation driving live Subway Surfers inputs.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-white/60">
        <span>PYZBAR · LANDMARKS.NPY · ATTENDANCE.CSV</span>
        <span className="text-lime">IIIT SRI CITY</span>
      </div>
    </div>
  );
}
