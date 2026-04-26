import React from 'react';
import type { PokemonData } from '../utils/saveStructures';
import pokedex from '../data/pokedex.json';

interface PokemonEditorProps {
  pokemon: PokemonData;
  onChange: (updated: PokemonData) => void;
}

export const PokemonEditor: React.FC<PokemonEditorProps> = ({ pokemon, onChange }) => {
  const handleSpeciesChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...pokemon, speciesId: parseInt(e.target.value) });
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
          {/* Sprite placeholder */}
          <span className="text-xs">Sprite</span>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Species</label>
          <select
            value={pokemon.speciesId}
            onChange={handleSpeciesChange}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
          >
            {pokedex.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <h4 className="font-bold mb-2">IVs</h4>
          {Object.entries(pokemon.ivs).map(([stat, val]) => (
            <div key={stat} className="flex justify-between items-center text-sm">
              <span className="uppercase">{stat}</span>
              <input
                type="number"
                min="0"
                max="31"
                value={val}
                onChange={(e) => onChange({
                  ...pokemon,
                  ivs: { ...pokemon.ivs, [stat]: parseInt(e.target.value) }
                })}
                className="w-12 border rounded px-1"
              />
            </div>
          ))}
        </div>
        <div>
          <h4 className="font-bold mb-2">EVs</h4>
          {Object.entries(pokemon.evs).map(([stat, val]) => (
            <div key={stat} className="flex justify-between items-center text-sm">
              <span className="uppercase">{stat}</span>
              <input
                type="number"
                min="0"
                max="252"
                value={val}
                onChange={(e) => onChange({
                  ...pokemon,
                  evs: { ...pokemon.evs, [stat]: parseInt(e.target.value) }
                })}
                className="w-12 border rounded px-1"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
