import type React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DoorInteriorArt } from '../art/ExteriorArt';
import { ExteriorScene } from '../art/Scenes';
import { BedroomScene, GardenScene, HallScene, OfficeScene } from '../art/Scenes2';

const s = (el: React.ReactElement) => () => renderToStaticMarkup(el);

export const LAYERS = [
  { name: 'door-interior', dir: 'exterior', w: 200, h: 280, scale: 3, quality: 84, svg: s(<DoorInteriorArt />) },
  { name: 'scene', dir: 'exterior', w: 1600, h: 1000, scale: 1.5, quality: 84, svg: s(<ExteriorScene />) },
  { name: 'hall', dir: 'hall', w: 1600, h: 1000, scale: 1.25, quality: 84, svg: s(<HallScene />) },
  { name: 'bedroom', dir: 'rooms', w: 1600, h: 1000, scale: 1.25, quality: 84, svg: s(<BedroomScene />) },
  { name: 'office', dir: 'rooms', w: 1600, h: 1000, scale: 1.25, quality: 84, svg: s(<OfficeScene />) },
  { name: 'garden', dir: 'rooms', w: 1600, h: 1000, scale: 1.25, quality: 84, svg: s(<GardenScene />) },
];
