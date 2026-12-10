import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { Pokemon } from '../types/Pokemon';

import { atributosIniciais, nivelInicial, experienciaInicial} from '../data/atributosIniciais';

import { limiteAtributos } from '../utils/limiteAtributos';
import { cores } from '../styles/cores';
import PokemonCard from '../components/PokemonCard';
import BarraAtributo from '../components/Barrinhas';
import BotaoAcao from '../components/Botao';

// Define as propriedades que a tela vai receber
type Props = {
  pokemonInicial: Pokemon;
};

// Recebe o Pokémon escolhido na primeira tela
export default function TelaPrincipal({ pokemonInicial }: Props) {

//Status do pokemon
const [saciedade, setSaciedade] = useState(atributosIniciais.saciedade);
const [felicidade, setFelicidade] = useState(atributosIniciais.felicidade);
const [energia, setEnergia] = useState(atributosIniciais.energia);
const [higiene, setHigiene] = useState(atributosIniciais.higiene);

// Status do nível e experiencia
const [nivel, setNivel] = useState<number>(nivelInicial);
const [experiencia, setExperiencia] = useState<number>(experienciaInicial);

// Vai controlar o tempo e diminuir os atributos (10 seg)
  useEffect(() => {
const intervalo = setInterval(() => {

    setSaciedade(valor => Math.max(0, valor - 2));
      setFelicidade(valor => Math.max(0, valor - 2));
      setEnergia(valor => Math.max(0, valor - 2));
      setHigiene(valor => Math.max(0, valor - 2));
    }, 10000);

    // limpa o intervalo ao desmontar
    return () => clearInterval(intervalo); }, []);

  // Vai ganhar experiencia ao treinar e atingit 100 pontos
function ganharExperiencia() {
  const novaExperiencia = Number(experiencia) + 20;

  if (novaExperiencia >= 100) {
    setNivel(nivel + 1);
    setExperiencia(novaExperiencia - 100);
  } else {
    setExperiencia(novaExperiencia);
  }
}

  // mensagem de emoções
  function mensagemPokemon() {

    if (saciedade <= 30) return 'Estou com fome!';

    if (energia <= 15) {
      return 'Estou muito cansado!';
    }

    if (higiene <= 20) {
      return 'Preciso tomar um banho!';
    }

    if (felicidade <= 10) {
      return 'Estou triste!';
    }

    if (felicidade >= 80) {
      return 'Estou muito feliz!';
    }
    return 'Estou ótimo!';

  }

  
return (
  <ScrollView style={styles.tela}>
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Meu Pokémon
      </Text>

   <PokemonCard pokemon={pokemonInicial} />

   

{/* mensagem muda conforme os atributos */}
      <View style={styles.mensagem}>
        <Text style={styles.textoMensagem}>
          {mensagemPokemon()}
        </Text>
      </View>

   <Text style={styles.nivel}>
        Nível {nivel}
      </Text>

      <Text style={styles.experiencia}>
        Experiencia: {experiencia}/100
      </Text>
      

{/* Barra visual da experiencia */}
      <View style={styles.linhaExperiencia}>
        <View
          style={[
            styles.progressoExperiencia,
            { width: `${experiencia}%` }
          ]}
        />
      </View>

      <Text style={styles.subtitulo}>
        Atributos do Pokémon
      </Text>

    <BarraAtributo
  titulo="Saciedade"
  valor={saciedade}
  cor={cores.atributo}
/>

<BarraAtributo
  titulo="Felicidade"
  valor={felicidade}
  cor={cores.atributo}
/>

<BarraAtributo
  titulo="Energia"
  valor={energia}
  cor={cores.atributo}
/>

<BarraAtributo
  titulo="Higiene"
  valor={higiene}
  cor={cores.atributo}
/>

      <Text style={styles.subtitulo}>
        Cuide do seu Pokémon!
      </Text>

      <View style={styles.botoes}>

       <BotaoAcao
  titulo="Alimentar"
  cor={cores.botao}
  aoPressionar={() =>
    setSaciedade(limiteAtributos(saciedade + 20))
  }
/>

<BotaoAcao
  titulo="Brincar"
  cor={cores.botao}
  aoPressionar={() => {
    setFelicidade(limiteAtributos(felicidade + 20));
    setEnergia(limiteAtributos(energia - 15));
    setSaciedade(limiteAtributos(saciedade - 10));
  }}
/>

<BotaoAcao
  titulo="Dormir"
  cor={cores.botao}
  aoPressionar={() =>
    setEnergia(limiteAtributos(energia + 25))
  }
/>

<BotaoAcao
  titulo="Limpar"
  cor={cores.botao}
  aoPressionar={() =>
    setHigiene(limiteAtributos(higiene + 20))
  }
/>

<BotaoAcao
  titulo="Treinar"
  cor={cores.botao}
  aoPressionar={() => {
    ganharExperiencia();
    setEnergia(limiteAtributos(energia - 20));
    setSaciedade(limiteAtributos(saciedade - 10));
  }}
/>

      </View>

    </View>
  </ScrollView>
);

}

const styles = StyleSheet.create({

  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },

  container: {
    padding: 20,
    alignItems: 'center',
  },

  titulo: {
    fontWeight: 'bold',
    fontSize: 28,
    color: '#3d40c7',
    marginTop: 30,
  },

  nivel: {
    fontSize: 16,
    color: '#000000',
  },

  mensagem: {

    backgroundColor: '#3d40c7',
    padding: 12,
    borderRadius: 15,
    marginVertical: 10,
    width: '100%',
    alignItems: 'center',
  },

  textoMensagem: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#f6f0f0',
  },

  experiencia: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 8,
  },

  linhaExperiencia: {
    width: '100%',
    height: 12,
    backgroundColor: '#D5D5D5',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressoExperiencia: {
    height: 12,
    backgroundColor: '#363636',
    borderRadius: 10,
  },

  subtitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#000000',
    alignSelf: 'flex-start',
    marginTop: 25,
    marginBottom: 10,
  },

  botoes: {
    width: '100%',
    marginBottom: 30,
  },

});