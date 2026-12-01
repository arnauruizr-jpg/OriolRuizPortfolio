import { BOOKS, COMPETENCIES, CONTACT_CHANNELS, CV_FILE, EXPERIENCES } from '../content';
import { useRouter } from '../navigation/router';
import Link from '../components/Link';
import { formatPeriod } from '../utils/dates';
import { BASE } from '../utils/routes';
import './profile.css';

/** Vista professional ràpida: clara, imprimible i compartible amb URL directa. */
export default function Profile() {
  const { t, lang } = useRouter();
  const exps = [...EXPERIENCES].reverse();
  return (
    <article className="profile">
      <header className="profile__head">
        <p className="eyebrow">{t.ui.quickAccess}</p>
        <h1 className="display">Oriol Ruiz</h1>
        <p className="profile__headline">{t.profile.headline}</p>
        <div className="profile__actions no-print">
          <button type="button" className="btn" onClick={() => window.print()}>{t.ui.printProfile}</button>
          {CV_FILE ? <a className="btn btn--solid" href={BASE + CV_FILE} download>{t.ui.downloadCv}</a> : null}
          <Link className="link-arrow" to={{ room: 'casa' }}>{t.ui.seeImmersive}</Link>
        </div>
      </header>

      <section className="profile__block" aria-labelledby="p-about">
        <h2 id="p-about" className="profile__h">{t.ui.about}</h2>
        <div className="prose">{t.profile.summary.map((p, i) => <p key={i}>{p}</p>)}</div>
      </section>

      <section className="profile__block" aria-labelledby="p-exp">
        <h2 id="p-exp" className="profile__h">{t.ui.experience}</h2>
        <ol className="profile__list">
          {exps.map((e) => {
            const x = t.experiences[e.id];
            return (
              <li key={e.id} className={`profile__item${e.end === null ? ' is-current' : ''}`}>
                <div className="profile__when">{formatPeriod(e, lang, t.ui.present)}</div>
                <div>
                  <h3 className="profile__role">
                    <Link to={{ room: 'expedient', id: e.id }}>{x.role}</Link>
                  </h3>
                  <p className="profile__org">{x.organization}{x.programme ? ` · ${x.programme}` : ''}{x.workplace ? ` · ${x.workplace}` : ''} · {x.place}</p>
                  <ul className="profile__points">{x.learnings.slice(0, 4).map((l, i) => <li key={i}>{l}</li>)}</ul>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="profile__block" aria-labelledby="p-edu">
        <h2 id="p-edu" className="profile__h">{t.ui.education}</h2>
        <ul className="profile__edu">
          {[...BOOKS].reverse().map((b) => <li key={b}>{t.books[b].title}</li>)}
        </ul>
      </section>

      <section className="profile__block" aria-labelledby="p-skills">
        <h2 id="p-skills" className="profile__h">{t.ui.skills}</h2>
        <ul className="profile__skills">{COMPETENCIES.map((c) => <li key={c}>{t.competencies[c]}</li>)}</ul>
      </section>

      {CONTACT_CHANNELS.length ? (
        <section className="profile__block" aria-labelledby="p-contact">
          <h2 id="p-contact" className="profile__h">{t.ui.contact}</h2>
          <ul className="profile__contact">{CONTACT_CHANNELS.map((c) => <li key={c.href}><a href={c.href}>{c.label}</a></li>)}</ul>
        </section>
      ) : null}
    </article>
  );
}
