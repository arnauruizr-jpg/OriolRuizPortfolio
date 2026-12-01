import { HAS_CONTACT } from '../content';
import { useRouter } from '../navigation/router';
import LangSwitch from './LangSwitch';
import Link from './Link';

export default function Footer() {
  const { t } = useRouter();
  return (
    <footer className="site-footer on-dark">
      <span>© {new Date().getFullYear()} Oriol Ruiz</span>
      <nav aria-label={t.ui.menu}>
        <LangSwitch />
        <Link to={{ room: 'perfil' }}>{t.ui.profile}</Link>
        {HAS_CONTACT ? <Link to={{ room: 'contacte' }}>{t.ui.footerContact}</Link> : null}
      </nav>
    </footer>
  );
}
