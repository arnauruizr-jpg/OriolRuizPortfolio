import { useEffect, useState } from 'react';
import { CV_FILE, HAS_CONTACT } from '../content';
import { useRouter } from '../navigation/router';
import { BASE } from '../utils/routes';
import LangSwitch from './LangSwitch';
import Link from './Link';

function HouseMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M2 12 L12 4 L22 12" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 10.5 V21 H19 V10.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 21 V16.5 A2 2 0 0 1 14 16.5 V21" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function Header() {
  const { t, route } = useRouter();
  const [solid, setSolid] = useState(false);
  const immersive = route.room === 'exterior' || route.room === 'casa';

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  return (
    <header className="site-header" data-room={route.room} data-solid={!immersive && solid ? 'true' : 'false'} data-tone="light">
      <Link to={{ room: 'casa' }} className="brand">
        <HouseMark />
        <span>{t.ui.houseName}</span>
      </Link>
      <nav className="header-nav" aria-label={t.ui.menu}>
        <Link to={{ room: 'perfil' }} aria-current={route.room === 'perfil' ? 'page' : undefined}>
          <span className="hide-sm">{t.ui.profile}</span>
          <span className="show-sm">{t.ui.profileShort}</span>
        </Link>
        {HAS_CONTACT ? <Link to={{ room: 'contacte' }} className="hide-sm">{t.ui.contact}</Link> : null}
        {CV_FILE ? <a href={BASE + CV_FILE} download className="hide-sm">CV</a> : null}
        <LangSwitch />
      </nav>
    </header>
  );
}
