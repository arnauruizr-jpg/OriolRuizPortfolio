import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useRouter } from '../navigation/router';
import { arrival } from '../navigation/arrival';
import { href } from '../utils/routes';
import { useParallax } from '../hooks/useParallax';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { BASE } from '../utils/routes';
import './exterior.css';

const img = (n: string) => `${BASE}assets/exterior/${n}.webp`;

export default function Exterior() {
  const { t, lang, navigate } = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [entering, setEntering] = useState(false);
  useParallax(stageRef);

  const goHall = () => {
    arrival.fromDoor = true;
    navigate({ room: 'casa' }, { transition: 'fade' });
  };

  const enter = () => {
    if (entering) return;
    if (prefersReducedMotion()) {
      navigate({ room: 'casa' }, { transition: 'none' });
      return;
    }
    setEntering(true);
    const frame = frameRef.current!;
    const q = gsap.utils.selector(frame);
    tl.current = gsap
      .timeline({ onComplete: goHall })
      .to(q('.door-leaf--l'), { rotateY: 104, duration: 1.5, ease: 'power2.inOut' }, 0)
      .to(q('.door-leaf--r'), { rotateY: -104, duration: 1.5, ease: 'power2.inOut' }, 0.06)
      .to(q('.door__light'), { opacity: 1, duration: 1.2 }, 0.2)
      .to(frame, { scale: 7.5, duration: 2.1, ease: 'power3.in' }, 0.25)
      .to(q('.layer--fg'), { scale: 1.6, opacity: 0, duration: 1.3, ease: 'power2.in' }, 0.25)
      .to(q('.exterior-copy'), { opacity: 0, y: -20, duration: 0.5 }, 0)
      .to(stageRef.current!.querySelector('.threshold-glow'), { opacity: 1, duration: 0.5 }, 1.95);
  };

  const skip = () => {
    tl.current?.kill();
    goHall();
  };

  useEffect(() => () => { tl.current?.kill(); }, []);

  // Gest de desplaçament: roda avall o lliscament amunt obre la porta (sense bloquejar res més)
  useEffect(() => {
    let startY: number | null = null;
    const onWheel = (e: WheelEvent) => { if (e.deltaY > 30) enter(); };
    const onTouchStart = (e: TouchEvent) => { startY = e.touches[0].clientY; };
    const onTouchEnd = (e: TouchEvent) => {
      if (startY !== null && startY - e.changedTouches[0].clientY > 70) enter();
      startY = null;
    };
    const el = stageRef.current!;
    el.addEventListener('wheel', onWheel, { passive: true });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entering]);

  return (
    <div className="exterior">
      <h1 className="visually-hidden">Oriol Ruiz — {t.exterior.discipline}</h1>
      <div className="stage" ref={stageRef}>
        <div className="stage__frame" ref={frameRef}>
          <div className="layer" data-depth="0.15"><img src={img('sky')} alt="" decoding="async" fetchPriority="high" /></div>
          <div className="layer" data-depth="0.35"><img src={img('hills')} alt="" decoding="async" /></div>
          <div className="layer layer--house" data-depth="0.7">
            <img src={img('house')} alt="" decoding="async" fetchPriority="high" />
            <button
              type="button"
              className="door"
              onClick={enter}
              aria-label={`${t.exterior.enter}: ${t.ui.houseName}`}
              disabled={entering}
            >
              <span className="door__interior"><img src={img('door-interior')} alt="" /></span>
              <span className="door__light" />
              <span className="door-leaf door-leaf--l"><img src={img('door-l')} alt="" /></span>
              <span className="door-leaf door-leaf--r"><img src={img('door-r')} alt="" /></span>
            </button>
          </div>
          <div className="layer layer--fg" data-depth="1.3"><img src={img('foreground')} alt="" decoding="async" /></div>
        </div>
        <div className="threshold-glow" aria-hidden="true" />

        <div className="exterior-copy exterior-copy--top">
          <p className="exterior-name" aria-hidden="true">Oriol Ruiz</p>
          <p className="exterior-discipline">{t.exterior.discipline}</p>
          <p className="exterior-tagline">{t.exterior.tagline}</p>
        </div>
        <div className="exterior-copy exterior-copy--bottom">
          <div className="exterior-actions">
            <button type="button" className="btn btn--solid" onClick={enter} disabled={entering}>
              {t.exterior.enter}
            </button>
            <a
              className="exterior-skip"
              href={href(lang, { room: 'casa' })}
              onClick={(e) => { e.preventDefault(); navigate({ room: 'casa' }); }}
            >
              {t.exterior.skip}
            </a>
          </div>
        </div>
        {entering ? (
          <button type="button" className="skip-anim" onClick={skip}>{t.ui.skipAnimation}</button>
        ) : null}
        <p className="visually-hidden" aria-live="polite">{entering ? t.ui.openingDoor : ''}</p>
      </div>
    </div>
  );
}
