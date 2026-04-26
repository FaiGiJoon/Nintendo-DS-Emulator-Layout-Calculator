import React, { useState } from 'react';
import type { SaveFile, PokemonData } from '../utils/saveStructures';
import { PokemonEditor } from './PokemonEditor';

interface TeamBuilderProps {
  save: SaveFile;
  onUpdate: (updatedSave: SaveFile) => void;
}

export const TeamBuilder: React.FC<TeamBuilderProps> = ({ save, onUpdate }) => {
  const [selectedTrainerIdx, setSelectedTrainerIdx] = useState(0);
  const [selectedPassIdx, setSelectedPassIdx] = useState(0);
  const [selectedPokemonIdx, setSelectedPokemonIdx] = useState(0);

  const currentTrainer = save.trainers[selectedTrainerIdx];
  const currentPass = currentTrainer.passes[selectedPassIdx];
  const currentPokemon = currentPass.pokemon[selectedPokemonIdx];

  const handlePokemonChange = (updatedPkmn: PokemonData) => {
    const newSave = { ...save };
    newSave.trainers[selectedTrainerIdx].passes[selectedPassIdx].pokemon[selectedPokemonIdx] = updatedPkmn;
    onUpdate(newSave);
  };

  return (
    <div className="space-y-6">
      <div className="flex space-x-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700">Trainer</label>
          <select
            className="mt-1 block w-full border-gray-300 rounded-md"
            value={selectedTrainerIdx}
            onChange={(e) => setSelectedTrainerIdx(parseInt(e.target.value))}
          >
            {save.trainers.map((t, i) => (
              <option key={i} value={i}>{t.name}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700">Battle Pass</label>
          <select
            className="mt-1 block w-full border-gray-300 rounded-md"
            value={selectedPassIdx}
            onChange={(e) => setSelectedPassIdx(parseInt(e.target.value))}
          >
            {currentTrainer.passes.map((p, i) => (
              <option key={i} value={i}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex space-x-4 overflow-x-auto pb-4">
        {currentPass.pokemon.map((p, i) => (
          <button
            key={i}
            onClick={() => setSelectedPokemonIdx(i)}
            className={`flex-shrink-0 w-24 h-24 rounded-lg border-2 flex flex-col items-center justify-center ${
              selectedPokemonIdx === i ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
            }`}
          >
            <span className="text-xs font-bold">Slot {i + 1}</span>
            <span className="text-[10px]">ID: {p.speciesId}</span>
          </button>
        ))}
      </div>

      {currentPokemon && (
        <PokemonEditor
          pokemon={currentPokemon}
          onChange={handlePokemonChange}
        />
      )}
    </div>
  );
};
