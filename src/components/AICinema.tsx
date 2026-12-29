import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { aiCinema } from "../data/content";

function getYoutubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1);
    if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
  } catch {
    // ignore
  }
  return null;
}

// Only videos already approved for the public portfolio. Keep each project
// distinct from the professional work and career credits above.
const featured = [
  {
    id: "first-leaf",
    title: "FIRST LEAF",
    category: "PRODUCT COMMERCIAL",
    description: "가상의 토너 브랜드를 위한 자체 제작 콘셉트 광고. 숲과 물, 제품의 질감을 중심으로 구성한 20초 광고 영상.",
    details: "2026 · 20초 · 9:16",
    process: "AI 이미지·영상 생성, 컷 편집 및 제품 타이틀 후반 작업.",
    src: "/personal-videos/first-leaf.mp4",
    poster: "/personal-videos/first-leaf-poster.jpg",
  },

];

const motionWorks = [
  {
    id: "scroll-loop",
    title: "THE SCROLL LOOP",
    category: "MOTION GRAPHICS",
    description: "숏폼 시청 습관을 조절하는 법. 무한 스크롤과 자동 재생, 추천 피드가 우리의 시청 습관을 어떻게 만드는지 살펴보는 30초 모션그래픽.",
    details: "2026 · 30초 · 9:16 · 오리지널 음악 및 효과음",
    process: "이미지 제작과 Python/Pillow 모션 디자인, FFmpeg 후반 작업을 통해 구성했습니다.",
    src: "/motion-graphics/the-scroll-loop.mp4",
    poster: "/motion-graphics/the-scroll-loop-poster.jpg",
  },
  {
    id: "request-timeout",
    title: "REQUEST TIMEOUT",
    category: "MOTION GRAPHICS",
    description: "HTTP 408 요청 시간 초과를 카운트다운과 타이포그래피로 표현한 영상.",
    details: "2026 · 12초 · 16:9",
    src: "/personal-videos/request-timeout.mp4",
    poster: "/personal-videos/request-timeout-poster.jpg",
  },
  {
    id: "http-404",
    title: "HTTP 404",
    category: "MOTION GRAPHICS",
    description: "복고풍 CRT 화면에서 신호를 탐색하고 끊긴 경로를 마주하는 404 오류 연출.",
    details: "2026 · 14초 · 4:3",
    src: "/personal-videos/http-404.mp4",
    poster: "/personal-videos/http-404-poster.jpg",
  },
  {
    id: "orange-press",
    title: "ORANGE PRESS",
    category: "MOTION GRAPHICS",
    description: "오렌지 단면의 조립부터 주스 추출과 잔을 채우는 과정까지 Blender로 제작한 3D 영상.",
    details: "2026 · 18초 · 9:16",
    src: "/personal-videos/orange-press.mp4",
    poster: "/personal-videos/orange-press-poster.jpg",
  },
];

export default function AICinema() {
  const [playing, setPlaying] = useState<string | null>(null);
  const nativeVideos = useRef<Record<string, HTMLVideoElement | null>>({});

  const pauseNative = (except?: string) => {
    Object.entries(nativeVideos.current).forEach(([id, video]) => {
      if (id !== except) video?.pause();
    });
  };

  return (
    <section id="ai-works" className="py-32 px-5 md:px-10 bg-bg-card/50">
      <div className="max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <p className="text-accent text-xs tracking-[3px] uppercase mb-3 font-medium">
            PERSONAL VIDEO PORTFOLIO
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text">
            Personal Works
          </h2>
          <p className="text-text-dim text-sm leading-7 mt-5">
            개인적으로 기획하고 제작한 영상 작업을 모았습니다.
          </p>
        </motion.div>

        <div className="max-w-[840px]">
          {featured.map((item) => (
            <article
              id={item.id}
              key={item.id}
              aria-labelledby={item.id + "-title"}
              className="border border-border bg-bg-card rounded-2xl overflow-hidden flex flex-col md:flex-row"
            >
              <figure className="max-w-[320px] w-full mx-auto md:mx-0 md:shrink-0 bg-black aspect-[9/16]">
                <video
                  ref={(node) => { nativeVideos.current[item.id] = node; }}
                  src={item.src}
                  poster={item.poster}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => { pauseNative(item.id); setPlaying(null); }}
                  aria-label={item.title}
                  className="w-full h-full object-contain"
                >
                  이 브라우저에서는 동영상 재생을 지원하지 않습니다.
                </video>
              </figure>
              <div className="p-6 md:p-8 border-t md:border-t-0 md:border-l border-border flex flex-col flex-1">
                <p className="text-accent text-xs tracking-[3px] uppercase mb-3 font-medium">
                  {item.category}
                </p>
                <h3 id={item.id + "-title"} className="text-2xl md:text-3xl font-bold tracking-tight text-text mb-4">
                  {item.title}
                </h3>
                <p className="text-text-dim text-sm leading-relaxed mb-4">{item.description}</p>
                <p className="text-text-muted text-xs leading-6 tracking-wider mb-3">{item.details}</p>
                <p className="text-text-dim text-xs leading-6 mt-auto">{item.process}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 md:mt-28 pt-12 md:pt-16 border-t border-border">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-text mb-9">
            Motion Graphics
          </h3>
          <div className="grid sm:grid-cols-2 gap-5 md:gap-7">
            {motionWorks.map((item) => (
              <article
                id={item.id}
                key={item.id}
                aria-labelledby={item.id + "-title"}
                className="rounded-xl overflow-hidden border border-border bg-bg-elevated flex flex-col"
              >
                <figure className="relative w-full aspect-[4/3] bg-black overflow-hidden">
                  <video
                    ref={(node) => { nativeVideos.current[item.id] = node; }}
                    src={item.src}
                    poster={item.poster}
                    controls
                    playsInline
                    preload="none"
                    onPlay={() => { pauseNative(item.id); setPlaying(null); }}
                    aria-label={item.title}
                    className="absolute inset-0 block w-full h-full object-contain"
                  >
                    이 브라우저에서는 동영상 재생을 지원하지 않습니다.
                  </video>
                </figure>
                <div className="p-5 md:p-6 border-t border-border flex flex-col flex-1">
                  <p className="text-accent text-[10px] tracking-[2px] uppercase mb-3 font-medium">{item.category}</p>
                  <h4 id={item.id + "-title"} className="text-xl font-bold tracking-tight text-text mb-3">{item.title}</h4>
                  <p className="text-text-dim text-sm leading-relaxed mb-4">{item.description}</p>
                  <p className="text-text-muted text-xs leading-6 tracking-wider mt-auto">{item.details}</p>
                  {"process" in item && <p className="text-text-dim text-xs leading-6 mt-3">{item.process}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* The previously published AI clips, now visible together as a grid. */}
        <div className="mt-20 md:mt-28 pt-12 md:pt-16 border-t border-border">
          <p className="text-accent text-xs tracking-[3px] uppercase mb-3 font-medium">
            AI VIDEO PRODUCTION
          </p>
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-text mb-9">
            Earlier Works
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
            {aiCinema.map((item) => {
              const videoId = getYoutubeId(item.youtubeUrl ?? "");
              const thumb = item.thumbnail ?? (videoId
                ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
                : "");
              const active = playing === item.id;
              return (
                <article key={item.id} className="rounded-xl overflow-hidden border border-border bg-bg-elevated">
                  <div className="relative aspect-video">
                    {active && item.videoUrl ? (
                      <video
                        src={item.videoUrl}
                        poster={thumb}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={item.title}
                        className="w-full h-full object-contain bg-black"
                      />
                    ) : active && videoId ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&vq=hd1080&hd=1`}
                        title={item.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    ) : (
                      <button
                        type="button"
                        aria-label={`${item.title} 재생`}
                        className="relative w-full h-full cursor-pointer group text-left"
                        onClick={() => { pauseNative(); setPlaying(item.id); }}
                      >
                        {thumb && (
                          <img
                            src={thumb}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        )}
                        <div className="absolute inset-0 bg-bg/10 group-hover:bg-bg/30 transition-colors duration-300" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-accent/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                            <Play size={19} className="text-bg ml-0.5" fill="currentColor" />
                          </div>
                        </div>
                      </button>
                    )}
                  </div>
                  <div className="px-4 py-4 flex items-center justify-between gap-3">
                    <h4 className="text-text text-sm font-semibold">{item.title}</h4>
                    {item.youtubeUrl && (
                      <a href={item.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-text-muted text-xs hover:text-accent shrink-0">
                        YouTube ↗
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
