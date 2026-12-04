import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const still = (name: string) => "dokkaebi/" + name;

export function WorkflowEntry() {
  return (
    <section className="my-8 border border-border rounded-xl overflow-hidden bg-bg-card" aria-label="대표 제작 사례">
      <Link to="?menu=workflow" className="grid md:grid-cols-[1.05fr_1fr] group hover:bg-accent/5 focus-visible:outline-2 focus-visible:outline-accent">
        <img src={still("s06c11-result-poster.jpg")} alt="청장실에서 일어난 강진영, S06C11 영상 검토본" className="w-full aspect-video object-cover"/>
        <div className="p-6 md:p-8 flex flex-col justify-center">
          <p className="text-xs tracking-widest text-accent mb-3">대표 제작 사례 · S06C11</p>
          <h2 className="text-2xl font-semibold mb-3">진영의 기립과 카메라 팔로우</h2>
          <p className="text-sm leading-7 text-text-dim">줄콘티, 실사 이미지 콘티, Blender 블록아웃, Higgsfield 영상 검토본을 동일 컷 기준으로 비교.</p>
          <span className="inline-flex items-center gap-2 mt-4 text-sm text-accent">공정별 자료 보기 <ArrowUpRight size={16}/></span>
        </div>
      </Link>
    </section>
  );
}

function CardHeader({ n, title }: { n: string; title: string }) {
  return <h3 className="flex items-baseline gap-3 text-lg font-semibold"><span className="font-mono text-sm text-accent">{n}</span>{title}</h3>;
}

export function ShotWorkflow() {
  return (
    <section className="space-y-7 py-6" aria-labelledby="s06-workflow-title">
      <div className="border-b border-border pb-6">
        <p className="text-xs tracking-widest text-accent mb-3">SCENE 06 · CUT 11</p>
        <h2 id="s06-workflow-title" className="text-2xl md:text-3xl font-semibold mb-4">청장실 첫 대면 · 강진영 기립</h2>
        <p className="text-sm leading-7 text-text-dim max-w-[750px]">아라가 청장실에서 전날 밤 자신을 쫓던 진영과 마주치는 장면. 진영의 기립부터 아라를 향한 시선까지 한 컷으로 이어지도록 구성.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <article className="rounded-xl border border-border p-5 md:p-6">
          <CardHeader n="01" title="줄콘티"/>
          <dl className="mt-5 space-y-4 text-sm leading-7">
            <div><dt className="font-semibold">행동</dt><dd className="text-text-dim">진영이 소파에서 일어난 뒤 화면 왼쪽의 아라를 바라봄.</dd></div>
            <div><dt className="font-semibold">화각 및 카메라</dt><dd className="text-text-dim">진영 단독 미디엄 숏. 기립 높이에 맞춰 카메라가 올라감. 풀숏 전환 없음.</dd></div>
            <div><dt className="font-semibold">수정 기준</dt><dd className="text-text-dim">깊은 인사 동작 제외. 아라는 프레임 밖에 두고 진영의 시선으로 위치 전달.</dd></div>
          </dl>
          <p className="text-xs text-text-muted mt-4">줄콘티 v6 발췌 · 공개용 문장 정리</p>
        </article>
        <article className="rounded-xl border border-border p-5 md:p-6">
          <CardHeader n="02" title="이미지 콘티"/>
          <figure className="mt-4"><img src={still("s06c11-image-board.jpg")} alt="S06C11 실사 콘티: 검은 재킷과 흰 셔츠를 입고 청장실 소파에 앉은 강진영" className="w-full aspect-video object-contain bg-black rounded-lg" loading="lazy"/><figcaption className="mt-3 text-sm leading-7 text-text-dim">진영의 얼굴과 검은 재킷·흰 셔츠, 소파 위치, 청장실 주간광 설정. Cinema Studio에 사용한 v6 시작 이미지.</figcaption></figure>
        </article>
        <article className="rounded-xl border border-border p-5 md:p-6">
          <CardHeader n="03" title="Blender 블록아웃"/>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <figure><img src={still("s06c11-block-start.jpg")} alt="Blender 블록아웃 기립 전 프레임" className="w-full aspect-video rounded-md object-contain bg-black" loading="lazy"/><figcaption className="mt-2 text-xs text-text-muted">기립 전</figcaption></figure>
            <figure><img src={still("s06c11-block-rise.jpg")} alt="Blender 블록아웃 기립 완료 프레임" className="w-full aspect-video rounded-md object-contain bg-black" loading="lazy"/><figcaption className="mt-2 text-xs text-text-muted">기립 후</figcaption></figure>
          </div>
          <p className="mt-4 text-sm text-text-dim leading-7">콘티를 기준으로 더미 인물과 소파 배치. 50mm 카메라로 앉은 높이에서 선 높이까지의 이동과 미디엄 숏 유지를 검토. 해당 컷의 블록아웃을 동작 및 카메라 무빙 참조로 사용.</p>
        </article>
        <article className="rounded-xl border border-border p-5 md:p-6">
          <CardHeader n="04" title="Higgsfield 영상 검토본"/>
          <video controls muted playsInline preload="none" poster={still("s06c11-result-poster.jpg")} aria-label="S06C11 Cinema Studio 검토 영상, 6초 무음" className="w-full aspect-video bg-black rounded-lg mt-4"><source src={still("s06c11-cinema-review.mp4")} type="video/mp4"/></video>
          <p className="mt-3 text-sm text-text-dim leading-7">Cinema Studio 4.0에 이미지 콘티와 블록아웃을 각각 참조로 적용. 기립 동작, 카메라 상승, 화면 왼쪽으로 향하는 시선 확인.</p>
          <p className="mt-2 text-xs text-text-muted">기존 영상 발췌 · 6초 · 16:9 · 720p 원본의 경량 무음본</p>
        </article>
      </div>
      <article className="rounded-xl border border-border px-5 py-5 md:px-7 grid sm:grid-cols-[1fr_230px] gap-4">
        <div><h3 className="text-base font-semibold mb-2">검수 및 보완사항</h3><p className="text-sm text-text-dim leading-7">약 1.5초에서 정수리 일부가 프레임 밖으로 나감. 기립 초반 카메라 상승 시점과 머리 위 여백 보완 필요. 템포와 구도 검토용으로 보관.</p></div>
        <img src={still("s06c11-result-check.jpg")} alt="영상 1.5초 부근, 진영의 정수리가 프레임 상단을 벗어나는 검수 프레임" className="w-full rounded-lg aspect-video object-contain bg-black" loading="lazy"/>
      </article>
      <p className="text-sm text-text-dim leading-7">구다영 · 작품 기획, 컷 연출 방향 및 수정 기준 수립, 결과 검수</p>
    </section>
  );
}

export function BlockingBridge() {
  const frames = [
    ["frameboard/s06c11.webp", "프레임보드 콘티", "진영 단독 50mm 미디엄 숏. 아라는 화면 밖 왼쪽에 배치."],
    ["s06c11-block-start.jpg", "Blender · 기립 전", "소파에 앉은 진영의 높이에 카메라를 맞춤."],
    ["s06c11-block-rise.jpg", "Blender · 기립 후", "진영이 일어서는 높이에 맞춰 카메라를 올리고 미디엄 숏 유지."],
  ];
  return (
    <section className="pb-8" aria-labelledby="blocking-bridge-title">
      <p className="text-xs tracking-widest text-accent mb-3">S06C11 · 청장실 재회</p>
      <h2 id="blocking-bridge-title" className="text-2xl font-semibold mb-3">콘티에서 블로킹으로</h2>
      <p className="text-sm leading-7 text-text-dim max-w-[760px]">진영이 소파에서 일어나 아라를 바라보는 컷. 콘티에서 렌즈와 시선을 정하고, Blender 블로킹에서 일어나는 동작에 맞춰 카메라가 얼마나 따라 올라가야 하는지 확인.</p>
      <ol className="grid gap-4 mt-5 md:grid-cols-3">
        {frames.map(([src, title, note], i) => (
          <li key={src} className="overflow-hidden rounded-xl border border-border bg-bg-card">
            <figure>
              <img src={still(src)} alt={`S06C11 ${title}`} className="block w-full aspect-video object-contain bg-black" />
              <figcaption className="p-4">
                <h3 className="text-sm font-semibold"><span aria-hidden="true" className="text-accent mr-2">0{i + 1}</span>{title}</h3>
                <p className="mt-1 text-sm leading-6 text-text-dim">{note}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs leading-6 text-text-muted">프레임보드 이미지는 당시 줄콘티를 바탕으로 재구성. Blender 이미지는 기존 블로킹에서 발췌.</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-5">
        <Link to="?menu=conti" className="inline-flex min-h-11 items-center text-sm text-text-dim underline underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
          프레임보드 콘티로 돌아가기
        </Link>
        <Link to="?menu=workflow" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
          같은 컷의 영상 검토본 보기 <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function ChasePlanning() {
  return (
    <section className="py-10 border-t border-border">
      <p className="text-xs tracking-widest text-accent mb-3">SCENE 01 · 수장고 추격</p>
      <h2 className="text-xl md:text-2xl font-semibold mb-4">선반 배치와 시선 동선 수정</h2>
      <p className="text-sm leading-7 text-text-dim max-w-[760px]">입구에서 백자가 바로 보이지 않도록 별도 진열대를 없애고 오른쪽 안쪽 일반 선반 칸에 배치. 아라는 먼저 몸을 숨기고, 진영은 빈칸을 확인한 뒤 코너 너머로 보인 두루마기 자락을 단서로 추격. 코너를 추가해 두 인물의 동선이 한눈에 겹치지 않도록 조정.</p>
      <div className="grid sm:grid-cols-3 gap-4 mt-5">
        {[["s01-chase-layout.jpg", "수장고 선반 사이 초반 동선"], ["s01-chase-sightline.jpg", "선반과 코너를 활용한 시야 차단"], ["s01-chase-route.jpg", "추격 후반 이동 경로"]].map(([src,label]) => <figure key={src}><img src={still(src)} alt={label} loading="lazy" className="w-full aspect-video object-contain bg-black border border-border rounded-lg"/><figcaption className="text-xs text-text-muted mt-2">{label}</figcaption></figure>)}
      </div>
      <p className="mt-3 text-xs text-text-muted">Blender 동선 검토 v04 발췌 · S06C11 영상 입력 자료와 별도</p>
    </section>
  );
}

