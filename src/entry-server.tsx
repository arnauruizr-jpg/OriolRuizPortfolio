import { prerenderToNodeStream } from 'react-dom/static.node';
import App from './App';
import { RouterProvider } from './navigation/router';

/** Renderitza una ruta a HTML estàtic (per a indexació i primera càrrega sense JavaScript). */
export async function render(path: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <RouterProvider initialPath={path}>
      <App />
    </RouterProvider>,
  );
  const chunks: Buffer[] = [];
  for await (const c of prelude as AsyncIterable<Uint8Array>) chunks.push(Buffer.from(c));
  return Buffer.concat(chunks).toString('utf8');
}
export { allRoutes, routePath, pageTitle, BASE } from './utils/routes';
export { CONTENT, LANGS, SITE_URL, EXPERIENCES } from './content';
