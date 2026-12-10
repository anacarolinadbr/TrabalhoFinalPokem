import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Text, ActivityIndicator } from 'react-native-paper';

import { buscarPokemon } from '../services/pokemonApi';
import { Pokemon } from '../types/Pokemon';

type Props = {
  onSelectStarter: (pokemon: Pokemon) => void;
};

export default function StarterSelectionPage({ onSelectStarter }: Props) {

  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [carregando, setCarregando] = useState(true);

  // Busca os três Pokemon iniciais
  useEffect(() => {

    async function carregarPokemons() {
      try {
        const bulbasaur = await buscarPokemon('bulbasaur');
        const charmander = await buscarPokemon('charmander');
        const squirtle = await buscarPokemon('squirtle');

        setPokemons([bulbasaur, charmander, squirtle]);

      } catch (error) {
        console.log('Erro ao carregar Pokémon:', error);

      } finally {
        setCarregando(false);
      }
    }

    carregarPokemons();

  }, []);

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" />
        <Text>Carregando Pokemon</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.titulo}>
        Escolha seu Pokémon!
      </Text>

      <Text style={styles.subtitulo}>
        Escolha seu companheiro 
      </Text>

      {pokemons.map((pokemon) => (

        <Card key={pokemon.id} style={styles.card}>

          <Card.Title
            title={pokemon.nome.toUpperCase()}
            subtitle={`Tipo: ${pokemon.tipos.join(', ')}`}
          />

          <Card.Cover
            source={{ uri: pokemon.imagem }}
            style={styles.imagem}
          />

          <Card.Actions>
            <Button
              mode="contained"
              onPress={() => onSelectStarter(pokemon)}
            >
              Escolher Pokémon
            </Button>
          </Card.Actions>

        </Card>

      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    padding: 20,
    alignItems: 'center',
  },

  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 30,
    color: '#3d40c7',
  },

  subtitulo: {
    fontSize: 15,
    marginVertical: 15,
  },

  card: {
    width: '100%',
    marginBottom: 20,
  },

  imagem: {
    height: 180,
    backgroundColor: '#f5f5f5',
  },

});
