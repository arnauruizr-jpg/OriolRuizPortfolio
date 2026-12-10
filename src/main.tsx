import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/dm-serif-display/400.css';
import '@fontsource/dm-serif-display/400-italic.css';
import '@fontsource-variable/lora/wght.css';
import '@fontsource-variable/lora/wght-italic.css';
import '@fontsource-variable/nunito-sans/wght.css';
import './styles/global.css';
import App from './App';
import { RouterProvider } from './navigation/router';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <RouterProvider>
      <App />
    </RouterProvider>
  </StrictMode>
);
// Les pàgines pre-renderitzades s'hidraten (sense parpelleig); la 404 es renderitza de zero.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
