import { lazy, Suspense, useEffect, useRef } from 'react';
import { useRouter } from './navigation/router';
import { applyMeta } from './utils/meta';
import Header from './components/Header';
import Footer from './components/Footer';
import PlanNav from './navigation/PlanNav';

// Les estances es carreguen només quan es visiten
const Exterior = lazy(() => import('./rooms/Exterior'));
const Hall = lazy(() => import('./rooms/Hall'));
const Bedroom = lazy(() => import('./rooms/Bedroom'));
const Office = lazy(() => import('./rooms/Office'));
const Garden = lazy(() => import('./rooms/Garden'));
const Profile = lazy(() => import('./rooms/Profile'));
const Contact = lazy(() => import('./rooms/Contact'));

function Loading() {
  const { t } = useRouter();
  return <div className="loading" role="status">{t.ui.loading}</div>;
}

export default function App() {
  const { t, lang, route, notFound } = useRouter();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);

  useEffect(() => {
    applyMeta(lang, route);
    // Focus al contingut principal en canviar d'estança (lectors de pantalla)
    if (first.current) { first.current = false; return; }
    if (route.room !== 'expedient') main.current?.focus({ preventScroll: true });
  }, [lang, route]);

  const room = route.room === 'expedient' ? 'despatx' : route.room;
  const showFooter = room !== 'exterior' && room !== 'casa';

  return (
    <>
      <a className="skip-link" href="#contingut">{t.ui.skipToContent}</a>
      <Header />
      {notFound ? <p className="notice" role="status">{t.ui.notFound}</p> : null}
      <main id="contingut" ref={main} tabIndex={-1} className={`room room--${room}`}>
        <Suspense fallback={<Loading />}>
          {room === 'exterior' && <Exterior />}
          {room === 'casa' && <Hall />}
          {room === 'habitacio' && <Bedroom />}
          {room === 'despatx' && <Office />}
          {room === 'jardi' && <Garden />}
          {room === 'perfil' && <Profile />}
          {room === 'contacte' && <Contact />}
        </Suspense>
      </main>
      {room !== 'perfil' ? <PlanNav /> : null}
      {showFooter ? <Footer /> : null}
    </>
  );
}
