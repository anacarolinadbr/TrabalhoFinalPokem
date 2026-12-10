import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProgressBar } from 'react-native-paper';

// Informações que recebe
type Props = {
  titulo: string;
  valor: number;
  cor: string;
};

// Mostra os atributos
export default function Barrinhas({
  titulo,
  valor,
  cor
}: Props) {

  return (
    <View style={styles.container}>

      {/* Nome e valor atual */}
      <View style={styles.linha}>

        <Text style={styles.titulo}>
          {titulo}
        </Text>

        <Text style={styles.valor}>
          {valor}/100
        </Text>

      </View>

      {/* Barra que representa o atributo */}
      <ProgressBar
        progress={Math.max(0, Math.min(100, valor)) / 100}
        color={cor}
        style={styles.barra}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    marginVertical: 8,
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  titulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
  },

  valor: {
    fontSize: 14,
    color: '#666666',
  },

  barra: {
    height: 12,
    borderRadius: 10,
    backgroundColor: '#E5E5E5',
  },

});
