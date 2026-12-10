import { Pokemon } from '../types/Pokemon';

//Para buscar um Pokémon
export async function buscarPokemon(nomeOuId: string | number) {

  const resposta = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${nomeOuId}`
  );

  // verificação se encontrou o pokemon
  if (!resposta.ok) {
    throw new Error('Pokémon não encontrado!');
  }
  const dados = await resposta.json();

  // organiza as informações recebidas 
  const pokemon: Pokemon = {
    id: dados.id,
    nome: dados.name,
    //usa a imagem da api ou padrao se nao der certo
    imagem: dados.sprites.other['official-artwork'].front_default
      || dados.sprites.front_default,
    tipos: dados.types.map((item: any) => item.type.name),
    //a altura e peso fica em metros e quilogramas
    altura: dados.height / 10,
    peso: dados.weight / 10,
  };

  return pokemon;
}