export interface PokemonData {
  speciesId: number;
  heldItem: number;
  moves: number[];
  otId: number;
  exp: number;
  ivs: {
    hp: number;
    atk: number;
    def: number;
    spa: number;
    spd: number;
    spe: number;
  };
  evs: {
    hp: number;
    atk: number;
    def: number;
    spa: number;
    spd: number;
    spe: number;
  };
  personality: number;
  ability: number;
  nature: number;
  isShiny: boolean;
}

export interface PBRSave {
  gameType: 'PBR';
  trainers: TrainerData[];
  rawBuffer: ArrayBuffer;
}

export interface TrainerData {
  name: string;
  id: number;
  secretId: number;
  passes: BattlePass[];
}

export interface BattlePass {
  name: string;
  pokemon: PokemonData[];
}

export type SaveFile = PBRSave; // Extendable for other games later
