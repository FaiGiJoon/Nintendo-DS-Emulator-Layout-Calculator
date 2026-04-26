import { useState } from 'react'
import type { SaveFile } from './utils/saveStructures'
import { SaveUpload } from './components/SaveUpload'
import { TeamBuilder } from './components/TeamBuilder'
import { exportSaveFile, downloadBlob } from './utils/exportUtils'

function App() {
  const [save, setSave] = useState<SaveFile | null>(null)

  const handleExport = () => {
    if (!save) return;
    const blob = exportSaveFile(save);
    downloadBlob(blob, save.gameType === 'PBR' ? 'PbrSaveData' : 'save.sav');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Pokemon Save & Team Editor</h1>
            <p className="text-gray-600">Specialized for Pokemon Battle Revolution</p>
          </div>
          {save && (
            <button
              onClick={handleExport}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-lg"
            >
              Export Save
            </button>
          )}
        </header>

        <main>
          {!save ? (
            <SaveUpload onSaveLoaded={setSave} />
          ) : (
            <div className="space-y-6">
              <div className="bg-blue-600 text-white p-4 rounded-lg shadow flex justify-between items-center">
                <div>
                  <span className="font-bold">Detected Game:</span> {save.gameType}
                </div>
                <button
                  onClick={() => setSave(null)}
                  className="text-sm underline hover:text-blue-200"
                >
                  Load different file
                </button>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <TeamBuilder save={save} onUpdate={setSave} />
              </div>
            </div>
          )}
        </main>

        <footer className="mt-12 text-center text-gray-500 text-sm">
          Built for PBR Compatibility • Supports 493 Pokemon
        </footer>
      </div>
    </div>
  )
}

export default App
