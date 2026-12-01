import type React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BedroomArt, GardenArt, OfficeArt } from '../art/RoomsArt';
import { HallArt } from '../art/HallArt';
import { DoorInteriorArt } from '../art/ExteriorArt';

const s = (el: React.ReactElement) => () => renderToStaticMarkup(el);

export const LAYERS = [
  { name: 'door-interior', dir: 'exterior', w: 200, h: 280, scale: 3, quality: 84, svg: s(<DoorInteriorArt />) },
  { name: 'hall', dir: 'hall', w: 1600, h: 1000, scale: 1.4, quality: 82, svg: s(<HallArt />) },
  { name: 'bedroom', dir: 'rooms', w: 1600, h: 1000, scale: 1.4, quality: 82, svg: s(<BedroomArt />) },
  { name: 'office', dir: 'rooms', w: 1600, h: 1000, scale: 1.4, quality: 82, svg: s(<OfficeArt />) },
  { name: 'garden', dir: 'rooms', w: 1600, h: 1000, scale: 1.4, quality: 82, svg: s(<GardenArt />) },
];
