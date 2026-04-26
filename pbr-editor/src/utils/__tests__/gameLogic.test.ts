import { describe, it, expect } from 'vitest';
import { getAccessiblePokemon } from '../gameLogic';
import type { PBRSave } from '../saveStructures';

describe('gameLogic', () => {
  it('should return 493 pokemon for PBR', () => {
    const mockSave: PBRSave = {
      gameType: 'PBR',
      trainers: [],
      rawBuffer: new ArrayBuffer(2 * 1024 * 1024)
    };

    const accessible = getAccessiblePokemon(mockSave);
    expect(accessible.length).toBe(493);
    expect(accessible[accessible.length - 1].name).toBe('Arceus');
  });
});
