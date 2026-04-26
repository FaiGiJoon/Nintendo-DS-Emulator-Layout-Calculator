# Pokemon Save & Team Editor

A web-based tool for editing Pokemon save files, specifically optimized for **Pokemon Battle Revolution (PBR)** and mainline Generation 4 games.

## Features

- **PBR Support**: Specialized handling for `PbrSaveData` files.
- **Full Pokedex**: Access to all 493 Pokemon available in Gen 4/PBR.
- **Easy UI**: Simple interface to build and modify teams without needing external tools.
- **Safe Filtering**: Automatically restricts Pokemon selection based on the detected game to prevent compatibility issues.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1. Navigate to the editor directory:
   ```bash
   cd pbr-editor
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to the URL provided (usually `http://localhost:5173`).

## Usage

1. **Upload**: Drag and drop your save file (e.g., `PbrSaveData` or `.sav`) into the upload area.
2. **Edit**: Select a Trainer and Battle Pass, then click on a Pokemon slot to edit its species, IVs, and EVs.
3. **Download**: Once finished, click "Export" to download your modified save file.

## Development

The project is built with:
- **React**: Frontend framework
- **TypeScript**: Static typing
- **Vite**: Build tool
- **Tailwind CSS**: Styling
