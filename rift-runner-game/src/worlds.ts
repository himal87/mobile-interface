import type { WorldId } from './types';

export interface WorldTheme {
  id: WorldId;
  name: string;
  shortName: string;
  bgKey: string;
  skyTop: number;
  skyBottom: number;
  platformFill: number;
  platformTop: number;
  platformOutline: number;
  bridgeFill: number;
  movingFill: number;
  collapsingFill: number;
  spikeFill: number;
  spikeOutline: number;
  accentColor: number;
  weatherKind: 'spores' | 'embers' | 'blizzard';
  particleColor: number;
  ambientTint: number;
}

export const WORLD_THEMES: Record<WorldId, WorldTheme> = {
  1: {
    id: 1,
    name: 'THE FORGOTTEN WILDS',
    shortName: 'WORLD 1',
    bgKey: 'bg_world1',
    skyTop: 0x0c2429,
    skyBottom: 0x1a3e3c,
    platformFill: 0x263532,
    platformTop: 0x4ca662,
    platformOutline: 0x0b1210,
    bridgeFill: 0x6b472b,
    movingFill: 0x35697a,
    collapsingFill: 0x6e5440,
    spikeFill: 0xd94555,
    spikeOutline: 0x120608,
    accentColor: 0x4be8ff,
    weatherKind: 'spores',
    particleColor: 0x9ef5b2,
    ambientTint: 0xffffff,
  },
  2: {
    id: 2,
    name: 'THE FRACTURED ABYSS',
    shortName: 'WORLD 2',
    bgKey: 'bg_world2',
    skyTop: 0x1a0b18,
    skyBottom: 0x3b121c,
    platformFill: 0x231d29,
    platformTop: 0xd9612b,
    platformOutline: 0x09060d,
    bridgeFill: 0x4c4759,
    movingFill: 0x7e42c2,
    collapsingFill: 0x75352d,
    spikeFill: 0xff6229,
    spikeOutline: 0x1a0502,
    accentColor: 0xb66bff,
    weatherKind: 'embers',
    particleColor: 0xff8a3d,
    ambientTint: 0xffe8dc,
  },
  3: {
    id: 3,
    name: 'HIMAL WORLD',
    shortName: 'WORLD 3',
    bgKey: 'bg_world3',
    skyTop: 0x0e1d3b,
    skyBottom: 0x274775,
    // High-contrast dark slate rock with bright ice-rim and heavy dark outline
    platformFill: 0x1c283d,
    platformTop: 0xbfe9ff,
    platformOutline: 0x050912,
    bridgeFill: 0x5c3e2e,
    movingFill: 0x275f85,
    collapsingFill: 0x445873,
    spikeFill: 0xff3b5c,
    spikeOutline: 0x0c0308,
    accentColor: 0x57f0ff,
    weatherKind: 'blizzard',
    particleColor: 0xe6f7ff,
    ambientTint: 0xf4f9ff,
  },
};
