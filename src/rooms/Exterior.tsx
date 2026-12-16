import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useRouter } from '../navigation/router';
import { arrival } from '../navigation/arrival';
import { useParallax } from '../hooks/useParallax';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { BASE } from '../utils/routes';
import './exterior.css';

const img = (n: string) => `${BASE}assets/exterior/${n}.webp`;

export default function Exterior() {
  const { t, navigate } = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [entering, setEntering] = useState(false);
  useParallax(stageRef);

  const goHall = () => {
    arrival.fromDoor = true;
    navigate({ room: 'casa' }, { transition: 'door' });
  };

  const enter = () => {
    if (entering) return;
    if (prefersReducedMotion()) {
      navigate({ room: 'casa' }, { transition: 'none' });
      return;
    }
    setEntering(true);
    const frame = frameRef.current!;
    const stage = stageRef.current!;
    const q = gsap.utils.selector(stage);
    const L = q('.door-leaf--l'), R = q('.door-leaf--r');
    gsap.set([L, R], { filter: 'brightness(1)' });
    tl.current = gsap
      .timeline({ onComplete: goHall, defaults: { overwrite: 'auto' } })
      // el text i l'indicador s'aparten
      .to(q('.door-cue, .door-halo'), { opacity: 0, duration: 0.45, ease: 'power1.out' }, 0)
      // el pany cedeix: un petit joc de les fulles
      .to(L, { rotateY: 6, duration: 0.18, ease: 'power2.out' }, 0.05)
      .to(R, { rotateY: -6, duration: 0.18, ease: 'power2.out' }, 0.08)
      .to([L, R], { rotateY: 0, duration: 0.16, ease: 'power2.in' }, 0.25)
      // la càmera s'atansa una mica mentre la porta s'obre
      .to(frame, { scale: 1.22, duration: 1.1, ease: 'power1.inOut' }, 0.2)
      .to(L, { rotateY: 102, filter: 'brightness(0.55)', duration: 1.55, ease: 'power3.inOut' }, 0.42)
      .to(R, { rotateY: -102, filter: 'brightness(0.55)', duration: 1.55, ease: 'power3.inOut' }, 0.5)
      .fromTo(q('.door__interior img'), { scale: 1.18 }, { scale: 1, duration: 2.2, ease: 'power2.out' }, 0.42)
      .to(q('.door__light'), { opacity: 0.55, duration: 1.1, ease: 'power1.inOut' }, 0.6)
      .to(q('.door-spill'), { opacity: 1, duration: 1.1, ease: 'power1.inOut' }, 0.7)
      .to(q('.exterior-vignette'), { opacity: 1, duration: 1.4, ease: 'power1.in' }, 1.1)
      // creuem el llindar
      .to(frame, { scale: 9, duration: 1.5, ease: 'power3.in' }, 1.45)
      .to(q('.door__light'), { opacity: 0, duration: 0.8, ease: 'power1.in' }, 1.9)
      .to(q('.exterior-vignette'), { opacity: 0, duration: 0.6, ease: 'power1.in' }, 2.2);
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
      <p className="visually-hidden">{t.exterior.tagline}</p>
      <div className="stage" ref={stageRef}>
        <div className="stage__frame" ref={frameRef}>
          <div className="layer layer--house" data-depth="0.5">
            <img src={img('scene')} alt="" decoding="async" fetchPriority="high" />
            <span className="door-spill" aria-hidden="true" />
            <span className="door-halo" aria-hidden="true" />
            <button
              type="button"
              className="door"
              onClick={enter}
              aria-label={`${t.exterior.enter}: ${t.ui.houseName}`}
              disabled={entering}
            >
              <span className="door__interior"><img src={`${BASE}assets/hall/hall.webp`} alt="" decoding="async" /></span>
              <span className="door__light" />
              <span className="door-leaf door-leaf--l"><img src={img('door-l')} alt="" /></span>
              <span className="door-leaf door-leaf--r"><img src={img('door-r')} alt="" /></span>
            </button>
            {/* Rajola amb el nom de la casa, com a les masies */}
            <span className="house-tile" aria-hidden="true">
              <span className="house-tile__small">Ca</span>
              <span className="house-tile__name">l'Oriol</span>
            </span>
            <span className="door-cue" aria-hidden="true">
              <span className="door-cue__text">{t.exterior.knock}</span>
              <span className="door-cue__arrow" />
            </span>
          </div>
        </div>
        <div className="exterior-vignette" aria-hidden="true" />
        <div className="threshold-glow" aria-hidden="true" />

        {entering ? (
          <button type="button" className="skip-anim" onClick={skip}>{t.ui.skipAnimation}</button>
        ) : null}
        <p className="visually-hidden" aria-live="polite">{entering ? t.ui.openingDoor : ''}</p>
      </div>
    </div>
  );
}
