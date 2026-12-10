import React, { useState } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';

import TelaPrincipal from './src/pages/TelaPrincipal';
import StarterSelectionPage from './src/pages/TelaInicial';
import { Pokemon } from './src/types/Pokemon';

export default function App() {

  const [pokemonEscolhido, setPokemonEscolhido] = useState<Pokemon | null>(null);

  return (
    <PaperProvider>

      {pokemonEscolhido ? (
        <TelaPrincipal pokemonInicial={pokemonEscolhido} />
      ) : (
        <StarterSelectionPage
          onSelectStarter={setPokemonEscolhido}
        />
      )}

    </PaperProvider>
  );
}
