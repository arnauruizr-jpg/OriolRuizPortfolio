import type React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DoorInteriorArt } from '../art/ExteriorArt';

const s = (el: React.ReactElement) => () => renderToStaticMarkup(el);

export const LAYERS = [
  { name: 'door-interior', dir: 'exterior', w: 200, h: 280, scale: 3, quality: 84, svg: s(<DoorInteriorArt />) },
];
