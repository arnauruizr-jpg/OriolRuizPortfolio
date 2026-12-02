import gsap from 'gsap';
import { CV_FILE } from '../content';
import type { ExperienceId } from '../content';
import { useRouter } from '../navigation/router';
import RoomHero from '../components/RoomHero';
import Link from '../components/Link';
import { BASE } from '../utils/routes';
import Folders from '../experiences/Folders';
import Timeline from '../experiences/Timeline';
import CompetencyMap from '../experiences/CompetencyMap';
import Dossier from '../experiences/Dossier';
import { useReveal } from '../hooks/useReveal';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { arrival } from '../navigation/arrival';
import './office.css';
import '../experiences/dossier.css';

export default function Office() {
  const { t, route, navigate } = useRouter();
  useReveal([t]);

  const open = (id: ExperienceId, el: HTMLElement) => {
    if (prefersReducedMotion()) { navigate({ room: 'expedient', id }, { transition: 'none', keepScroll: true }); return; }
    // La carpeta s'aixeca de la taula; l'expedient obert surt d'aquest mateix lloc
    gsap.timeline({ onComplete: () => { arrival.folderRect = el.getBoundingClientRect(); navigate({ room: 'expedient', id }, { transition: 'none', keepScroll: true }); gsap.set(el, { clearProps: 'all' }); } })
      .to(el, { y: -18, scale: 1.05, duration: 0.25, ease: 'power2.out' });
  };

  return (
    <div className="office">
      <RoomHero art={<img src={`${BASE}assets/rooms/office.webp`} alt="" decoding="async" fetchPriority="high" />} eyebrow={t.rooms.despatx.subtitle} title={t.rooms.despatx.name} hint={t.ui.filesHint}>
        <Folders onOpen={open} />
      </RoomHero>
      <div className="folders-mobile"><Folders onOpen={open} variant="list" /></div>

      <section className="section section--paper" aria-labelledby="tl-title">
        <div className="section-head reveal">
          <span className="eyebrow">2017 — {new Date().getFullYear()}</span>
          <h2 id="tl-title" className="h2">{t.ui.timeline}</h2>
          <p>{t.ui.timelineHint}</p>
        </div>
        <div className="wrap reveal"><Timeline /></div>
      </section>

      <section className="section section--desk" aria-labelledby="cm-title">
        <div className="section-head reveal">
          <span className="eyebrow">{t.rooms.despatx.name}</span>
          <h2 id="cm-title" className="h2">{t.ui.competencies}</h2>
          <p>{t.ui.competenciesHint}</p>
        </div>
        <div className="wrap reveal"><CompetencyMap /></div>
      </section>

      <section className="section office-outro">
        <div className="wrap office-outro__inner reveal">
          <p className="lede">{t.profile.summary[1]}</p>
          <div className="office-outro__links">
            <Link className="btn btn--solid" to={{ room: 'perfil' }}>{t.ui.profile}</Link>
            {CV_FILE ? <a className="btn" href={BASE + CV_FILE} download>{t.ui.downloadCv}</a> : null}
            <Link className="btn" to={{ room: 'casa' }} transition="leave">{t.ui.backToHall}</Link>
          </div>
        </div>
      </section>

      {route.room === 'expedient' ? <Dossier id={route.id} /> : null}
    </div>
  );
}
