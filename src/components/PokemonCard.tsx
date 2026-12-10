import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

import { Pokemon } from '../types/Pokemon';

// Informações que o componente recebe
type Props = {
  pokemon: Pokemon;
};

export default function PokemonCard({ pokemon }: Props) {

  return (
    <View style={styles.card}>

      {/* Nome e numero */}
      <View style={styles.cabecalho}>

        <Text style={styles.nome}>
          {pokemon.nome}
        </Text>

        <Text style={styles.numero}>
          Nº {String(pokemon.id).padStart(3, '0')}
        </Text>

      </View>

      {/*tipo */}
      <Text style={styles.tipo}>
        Tipo: {pokemon.tipos.join(', ')}
      </Text>

      {/* quadrado com a imagem */}
      <View style={styles.fundoImagem}>

        <Image
          source={{ uri: pokemon.imagem }}
          style={styles.imagem}
          resizeMode="contain"
        />

      </View>

      {/* altura e peso */}
      <View style={styles.informacoes}>

        <Text style={styles.textoInformacao}>
          Altura: {pokemon.altura} m
        </Text>

        <Text style={styles.textoInformacao}>
          Peso: {pokemon.peso} kg
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 12,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#3d40c7',
    marginVertical: 10,
  },

  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  nome: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#444343',
    textTransform: 'capitalize',
  },

  numero: {
    fontSize: 15,
    color: '#777777',
  },

  tipo: {
    fontSize: 14,
    color: '#555555',
    marginTop: 5,
    marginBottom: 10,
  },

  fundoImagem: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#F1F6F1',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  imagem: {
    width: '90%',
    height: '90%',
  },

  informacoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  textoInformacao: {
    fontSize: 14,
    color: '#555555',
  },

});
