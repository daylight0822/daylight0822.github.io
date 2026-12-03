import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import groups from "./dokkaebiFrameboardCuts.json";

export default function DokkaebiFrameboard() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [cutIndex, setCutIndex] = useState(0);
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const group = groups[groupIndex];
  const cut = group.cuts[cutIndex];
  const first = groupIndex === 0 && cutIndex === 0;
  const last = groupIndex === groups.length - 1 && cutIndex === group.cuts.length - 1;
  const total = groups.reduce((n, g) => n + g.cuts.length, 0);
  const position = cutIndex + 1 + groups.slice(0, groupIndex).reduce((n, g) => n + g.cuts.length, 0);

  function choose(index: number) {
    setGroupIndex(index);
    setCutIndex(0);
  }
  function step(delta: number) {
    const next = cutIndex + delta;
    if (next >= 0 && next < group.cuts.length) setCutIndex(next);
    else if (next < 0 && !first) {
      setGroupIndex(groupIndex - 1);
      setCutIndex(groups[groupIndex - 1].cuts.length - 1);
    } else if (next >= group.cuts.length && !last) {
      choose(groupIndex + 1);
    }
  }

  const actionStyle = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-border px-2.5 sm:px-3 text-xs text-text hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-35";
  return (
    <section aria-labelledby="frameboard-heading" className="pb-10">
      <header className="mb-5">
        <h2 id="frameboard-heading" className="text-2xl font-semibold text-text">콘티</h2>
        <p className="mt-2 text-sm leading-6 text-text-dim">1부 줄콘티를 바탕으로 프레임보드에서 인물·공간·카메라 배치. 주요 장면 {total}컷.</p>
      </header>
      <div aria-label="장면 선택" className="mb-3 flex flex-wrap gap-2">
        {groups.map((g, i) => (
          <button key={g.id} type="button" onClick={() => choose(i)} aria-pressed={i === groupIndex}
            className={`min-h-11 rounded-lg border px-3 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${i === groupIndex ? "border-accent bg-accent/5 text-accent" : "border-border text-text-dim hover:border-accent"}`}>
            {g.title}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-bg-card" onKeyDown={(e) => {
        if (e.target instanceof HTMLSelectElement || e.altKey || e.metaKey || e.ctrlKey) return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
        <figure className="m-0" aria-label="프레임보드 콘티 프레임"
          onPointerDown={(e) => {
            if (e.pointerType === "touch") {
              pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
              e.currentTarget.setPointerCapture(e.pointerId);
            }
          }}
          onPointerCancel={() => { pointer.current = null; }}
          onPointerUp={(e) => {
            const start = pointer.current;
            pointer.current = null;
            if (!start || e.pointerId !== start.id) return;
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
          }} style={{ touchAction: "pan-y" }}>
          <img key={cut.code} src={`dokkaebi/frameboard/${cut.code.toLowerCase()}.webp`} width={1120} height={630} draggable={false}
            alt={`${cut.code} ${cut.title} 프레임보드 카메라 구도`} className="block aspect-video w-full select-none bg-black object-contain" />
          <figcaption aria-live="polite" aria-atomic="true" className="min-h-28 px-4 py-4 sm:px-6">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-xs font-semibold tracking-wider text-accent">{cut.code}</span>
              <h3 className="text-base font-semibold text-text">{cut.title}</h3>
              <span className="text-xs text-text-muted">{cut.framing} · {cut.lens} mm</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-text-dim">{cut.note}</p>
          </figcaption>
        </figure>
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-t border-border px-3 py-3 sm:px-6">
          <button type="button" aria-label="이전 컷" disabled={first} onClick={() => step(-1)} className={actionStyle}>
            <ChevronLeft size={16} aria-hidden="true" /> 이전
          </button>
          <div className="flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <label className="sr-only" htmlFor="frameboard-cut">컷 번호 선택</label>
            <select id="frameboard-cut" value={cutIndex} onChange={(e) => setCutIndex(Number(e.target.value))}
              className="min-h-11 max-w-full rounded-lg border border-border bg-bg-card px-2 text-xs text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
              {group.cuts.map((c, i) => <option key={c.code} value={i}>{c.code}</option>)}
            </select>
            <span className="text-xs tabular-nums text-text-muted">{position} / {total}</span>
          </div>
          <button type="button" aria-label="다음 컷" disabled={last} onClick={() => step(1)} className={actionStyle}>
            다음 <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
