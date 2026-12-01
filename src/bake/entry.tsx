import type React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BedroomArt, GardenArt, OfficeArt } from '../art/RoomsArt';
import { HallArt } from '../art/HallArt';
import { DoorInteriorArt, DoorLeafArt, ForegroundArt, HillsArt, HouseArt, SkyArt } from '../art/ExteriorArt';

const s = (el: React.ReactElement) => () => renderToStaticMarkup(el);

export const LAYERS = [
  { name: 'sky', dir: 'exterior', w: 1600, h: 1000, scale: 1.25, quality: 80, svg: s(<SkyArt />) },
  { name: 'hills', dir: 'exterior', w: 1600, h: 1000, scale: 1.25, quality: 80, transparent: true, svg: s(<HillsArt />) },
  { name: 'house', dir: 'exterior', w: 1600, h: 1000, scale: 1.5, quality: 84, transparent: true, svg: s(<HouseArt />) },
  { name: 'foreground', dir: 'exterior', w: 1600, h: 1000, scale: 1.25, quality: 80, transparent: true, svg: s(<ForegroundArt />) },
  { name: 'door-l', dir: 'exterior', w: 100, h: 280, scale: 5, quality: 86, svg: s(<DoorLeafArt side="l" />) },
  { name: 'door-r', dir: 'exterior', w: 100, h: 280, scale: 5, quality: 86, svg: s(<DoorLeafArt side="r" />) },
  { name: 'door-interior', dir: 'exterior', w: 200, h: 280, scale: 3, quality: 84, svg: s(<DoorInteriorArt />) },
  { name: 'hall', dir: 'hall', w: 1600, h: 1000, scale: 1.4, quality: 82, svg: s(<HallArt />) },
  { name: 'bedroom', dir: 'rooms', w: 1600, h: 1000, scale: 1.4, quality: 82, svg: s(<BedroomArt />) },
  { name: 'office', dir: 'rooms', w: 1600, h: 1000, scale: 1.4, quality: 82, svg: s(<OfficeArt />) },
  { name: 'garden', dir: 'rooms', w: 1600, h: 1000, scale: 1.4, quality: 82, svg: s(<GardenArt />) },
];
