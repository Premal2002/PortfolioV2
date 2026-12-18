import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import "./styles/anime.css";
import { chapters } from "./config/chapters";
import { cssVars } from "./config/theme";
import { sectionComponents } from "./sections";
import { useChapterScroll } from "./hooks/useChapterScroll";
import { useSlashInput } from "./hooks/useSlashInput";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { makeSfx } from "./lib/sfx";
import Nav from "./components/Nav";
import Intro from "./components/Intro";
import SlashSfx from "./components/SlashSfx";
import { personalInfo } from "../data/mock";

// three.js lives in its own chunk: text paints first, the world fades in after.
const SceneCanvas = lazy(() => import("./three/SceneCanvas"));

const visible = chapters.filter((c) => sectionComponents[c.id]);
const ids = visible.map((c) => c.id);
const rootVars = cssVars();

export default function AnimePortfolio() {
  const reducedMotion = usePrefersReducedMotion();
  const engine = useRef(null);
  const [sceneState, setSceneState] = useState("loading"); // loading | ready | failed
  const [sfx, setSfx] = useState([]);

  const onProgress = useCallback((v) => engine.current?.setScroll(v), []);
  const active = useChapterScroll(ids, onProgress);

  const onReady = useCallback((e) => {
    engine.current = e;
    if (e) {
      // sync to wherever the page already is (deep links, reload mid-page)
      window.dispatchEvent(new Event("scroll"));
      setSceneState("ready");
    }
  }, []);
  const onFail = useCallback(() => setSceneState("failed"), []);

  const onSlash = useCallback(({ x, y, nx, ny }) => {
    engine.current?.slash(nx, ny, 1);
    const item = makeSfx(x, y);
    setSfx((list) => [...list.slice(-3), item]);
    setTimeout(() => setSfx((list) => list.filter((s) => s.id !== item.id)), 700);
  }, []);
  useSlashInput(onSlash, !reducedMotion);

  const onIntroCut = useCallback(() => {
    engine.current?.slash(0.15, 0.05, 1.4);
  }, []);

  useEffect(() => {
    document.title = `${personalInfo.name} | ${personalInfo.title}`;
  }, []);

  return (
    <div className={`anime scene-${sceneState}`} style={rootVars}>
      <div className="anime-backdrop" aria-hidden="true" />
      {sceneState !== "failed" && (
        <Suspense fallback={null}>
          <SceneCanvas chapterIds={ids} reducedMotion={reducedMotion} onReady={onReady} onFail={onFail} />
        </Suspense>
      )}
      <div className="anime-vignette" aria-hidden="true" />

      <Nav chapters={visible} active={active} name={personalInfo.name} />

      <main id="main-content" tabIndex={-1} className="anime-main">
        {visible.map((c, i) => {
          const Section = sectionComponents[c.id];
          return <Section key={c.id} chapter={c} index={i} />;
        })}
      </main>

      <footer className="anime-footer">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. Hand-built with React &amp; three.js — every sword is
          code, no models.
        </p>
      </footer>

      <SlashSfx items={sfx} />
      <Intro ready={sceneState !== "loading"} reducedMotion={reducedMotion} onCut={onIntroCut} />
    </div>
  );
}
