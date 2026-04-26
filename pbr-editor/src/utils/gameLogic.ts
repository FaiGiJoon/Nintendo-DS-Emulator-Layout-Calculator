import type { SaveFile } from './saveStructures';
import pokedex from '../data/pokedex.json';

export interface PokedexEntry {
  id: number;
  name: string;
  types: string[];
  baseStats: {
    hp: number;
    atk: number;
    def: number;
    spa: number;
    spd: number;
    spe: number;
  };
  pbr_accessible: boolean;
}

export function getAccessiblePokemon(save: SaveFile): PokedexEntry[] {
  if (save.gameType === 'PBR') {
    // PBR supports up to 493 Pokemon (Gen 4)
    return pokedex.filter(p => p.id <= 493) as PokedexEntry[];
  }

  // Default to Gen 4 for now as requested
  return pokedex.filter(p => p.id <= 493) as PokedexEntry[];
}
