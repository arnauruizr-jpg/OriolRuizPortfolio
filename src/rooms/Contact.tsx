import { CONTACT_CHANNELS } from '../content';
import { useRouter } from '../navigation/router';
import Link from '../components/Link';
import './profile.css';

/** Carta de contacte (només visible quan hi ha canals autoritzats). */
export default function Contact() {
  const { t } = useRouter();
  return (
    <article className="profile letter">
      <p className="eyebrow">{t.ui.houseName}</p>
      <h1 className="display">{t.ui.contact}</h1>
      <p className="lede">{t.contact.text}</p>
      <ul className="profile__contact">{CONTACT_CHANNELS.map((c) => <li key={c.href}><a href={c.href}>{c.label}</a></li>)}</ul>
      <p>— Oriol Ruiz</p>
      <Link className="btn" to={{ room: 'casa' }}>{t.ui.backToHall}</Link>
    </article>
  );
}
