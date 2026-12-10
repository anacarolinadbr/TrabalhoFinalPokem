import React from 'react';
import { StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

// Informações que o botão recebe
type Props = {
  titulo: string;
  cor: string;
  aoPressionar: () => void;
};

export default function Botao({
  titulo,
  cor,
  aoPressionar
}: Props) {

  return (
    <Button
      mode="contained"
      buttonColor={cor}
      textColor="#FFFFFF"
      style={styles.botao}
      onPress={aoPressionar}
    >
      {titulo}
    </Button>
  );
}

const styles = StyleSheet.create({

  botao: {
    borderRadius: 12,
    margin: 5,
  },

});
