import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import groups from "./dokkaebiFrameboardCuts.json";

export default function DokkaebiFrameboard() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [cutIndex, setCutIndex] = useState(0);
  const [panelChoice, setPanelChoice] = useState<{code: string; index: number}>({code:"",index:0});
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const group = groups[groupIndex];
  const cut = group.cuts[cutIndex];
  const details = cut.panels;
  const panelIndex = panelChoice.code === cut.code ? panelChoice.index : 0;
  const shot = details[panelIndex];
  const first = groupIndex === 0 && cutIndex === 0;
  const last = groupIndex === groups.length - 1 && cutIndex === group.cuts.length - 1;
  const total = groups.reduce((n, g) => n + g.cuts.length, 0);
  const position = cutIndex + 1 + groups.slice(0, groupIndex).reduce((n, g) => n + g.cuts.length, 0);

  function choose(index: number) {
    setPanelChoice({code:"",index:0});
    setGroupIndex(index);
    setCutIndex(0);
  }
  function step(delta: number) {
    setPanelChoice({code:"",index:0});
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
      <section aria-labelledby="frameboard-tool-heading" className="mb-10 grid items-start gap-5 border-b border-border pb-8 md:grid-cols-2 md:gap-8">
        <div>
          <h3 id="frameboard-tool-heading" className="text-xl font-semibold text-text">프레임보드 · 자체 제작 콘티 도구</h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-text-dim">
            줄콘티에 적은 구도와 동선을 화면에서 바로 확인하기 위해 오프라인 3D 콘티 도구를 자체 제작했다.
            탑뷰에서 인물·소품·카메라 위치를 잡고, 촬영 뷰에서 렌즈와 프레이밍을 확인한다.
            카메라 무빙은 컷별로 키프레임을 설정하고, 잡은 구도는 콘티 보드에 저장해 이미지로 출력한다.
          </p>
          <Link to="?menu=03" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
            S06C11 블로킹 보기 <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <figure>
          <a href="dokkaebi/frameboard/workspace-s06c11.webp" target="_blank" rel="noopener noreferrer"
            aria-label="프레임보드 S06C11 작업 화면 크게 보기 (새 탭)"
            className="block overflow-hidden rounded-xl border border-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
            <img src="dokkaebi/frameboard/workspace-s06c11.webp" width={1800} height={1979} loading="lazy" decoding="async"
              alt="프레임보드 실제 작업 화면. S06C11 카메라 뷰, 탑뷰 인물 배치, 50mm 렌즈 설정, 기립 무빙 키프레임과 하단 콘티 보드."
              className="block h-auto w-full" />
          </a>
          <figcaption className="mt-2 text-xs leading-6 text-text-muted">S06C11 청장실 재회 · 촬영 뷰, 탑뷰, 카메라 키프레임과 하단 컷 목록 발췌 · 이전 작업 화면</figcaption>
        </figure>
      </section>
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
          <div key={cut.code} role="img" aria-label={`${cut.code} ${cut.title} · ${shot.label}`}
            className="block aspect-video w-full select-none bg-black bg-no-repeat"
            style={{backgroundImage: `url(dokkaebi/frameboard-v05/board-${shot.sheet}.webp)`, backgroundSize:"500% 200%", backgroundPosition:`${shot.col * 25}% ${shot.row * 100}%`}} />
          <figcaption aria-live="polite" aria-atomic="true" className="min-h-28 px-4 py-4 sm:px-6">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-xs font-semibold tracking-wider text-accent">{cut.code}</span>
              <h3 className="text-base font-semibold text-text">{cut.title}</h3>
              <span className="text-xs text-text-muted">{cut.framing} · {cut.lens} mm</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-text-dim">{cut.note}</p>
            {details.length > 1 && <div aria-label="같은 컷 안의 프레임" className="mt-3">
              <p className="mb-1 text-xs text-text-muted">한 컷 안의 주요 프레임</p>
              <div className="flex flex-wrap gap-2">
                {details.map((p, i) => <button key={p.label} type="button" aria-pressed={i === panelIndex}
                  className={`${actionStyle} ${i === panelIndex ? "border-accent text-accent" : ""}`}
                  onClick={() => setPanelChoice({code:cut.code,index:i})}>{p.label}</button>)}
              </div>
            </div>}
          </figcaption>
        </figure>
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-t border-border px-3 py-3 sm:px-6">
          <button type="button" aria-label="이전 컷" disabled={first} onClick={() => step(-1)} className={actionStyle}>
            <ChevronLeft size={16} aria-hidden="true" /> 이전
          </button>
          <div className="flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <label className="sr-only" htmlFor="frameboard-cut">컷 번호 선택</label>
            <select id="frameboard-cut" value={cutIndex} onChange={(e) => { setCutIndex(Number(e.target.value)); setPanelChoice({code:"",index:0}); }}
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
