
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';

const coresTipos = {
  fire: '#FFAD8A',
  water: '#91C9F4',
  grass: '#A8DDA0',
  electric: '#F8D879',
  psychic: '#F5A6C8',
  ice: '#A9E5E8',
  dragon: '#A99AE8',
  dark: '#A59AAE',
  fairy: '#F2B6D0',
  normal: '#C9C9C0',
  fighting: '#E99A91',
  flying: '#B5B8E8',
  poison: '#C99AD9',
  ground: '#D8B78B',
  rock: '#C6B58B',
  bug: '#B8CE78',
  ghost: '#A69ACB',
  steel: '#B9C9D5',
};

export default function DetailsScreen({ route, navigation }) {
  const pokemon = route.params.pokemon;

  const [linhaEvolutiva, setLinhaEvolutiva] = useState(null);
  const [carregandoEvolucao, setCarregandoEvolucao] = useState(true);
  const [erroEvolucao, setErroEvolucao] = useState(false);

  useEffect(() => {
    async function buscarEvolucoes() {
      try {
        setCarregandoEvolucao(true);
        setErroEvolucao(false);

        // Busca a espécie do Pokémon
        const respostaEspecie = await fetch(pokemon.species.url);
        const especie = await respostaEspecie.json();

        // Busca a cadeia evolutiva
        const respostaCadeia = await fetch(especie.evolution_chain.url);
        const dadosCadeia = await respostaCadeia.json();

        // Monta a árvore de evoluções
        async function montarArvore(no) {
          const respostaPokemon = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${no.species.name}`
          );

          const dadosPokemon = await respostaPokemon.json();

          const filhos = await Promise.all(
            no.evolves_to.map((evolucao) => montarArvore(evolucao))
          );

          return {
            pokemon: dadosPokemon,
            evolucoes: filhos,
          };
        }

        const arvore = await montarArvore(dadosCadeia.chain);
        setLinhaEvolutiva(arvore);

      } catch (erro) {
        console.log('Erro ao buscar evoluções:', erro);
        setErroEvolucao(true);
      } finally {
        setCarregandoEvolucao(false);
      }
    }

    buscarEvolucoes();
  }, [pokemon.id]);

  const atributos = [
    { nome: 'HP', valor: pokemon.stats[0].base_stat },
    { nome: 'Ataque', valor: pokemon.stats[1].base_stat },
    { nome: 'Defesa', valor: pokemon.stats[2].base_stat },
    { nome: 'Ataque especial', valor: pokemon.stats[3].base_stat },
    { nome: 'Defesa especial', valor: pokemon.stats[4].base_stat },
    { nome: 'Velocidade', valor: pokemon.stats[5].base_stat },
  ];

  const habilidades = pokemon.abilities
    .map((item) => item.ability.name.replace('-', ' '))
    .join(' • ');

  // Mostra cada Pokémon da árvore evolutiva
  function renderEvolucao(no) {
    const imagem =
      no.pokemon.sprites.other['official-artwork'].front_default ||
      no.pokemon.sprites.front_default;

    return (
      <View key={no.pokemon.id} style={styles.noEvolucao}>
        <TouchableOpacity
          style={[
            styles.cardEvolucao,
            pokemon.id === no.pokemon.id && styles.evolucaoAtual,
          ]}
          onPress={() =>
            navigation.push('Details', { pokemon: no.pokemon })
          }
        >
          {imagem && (
            <Image
              source={{ uri: imagem }}
              style={styles.imagemEvolucao}
            />
          )}

          <Text style={styles.nomeEvolucao}>
            {no.pokemon.name.toUpperCase()}
          </Text>

          <Text style={styles.numeroEvolucao}>
            #{no.pokemon.id.toString().padStart(3, '0')}
          </Text>

          {pokemon.id === no.pokemon.id && (
            <Text style={styles.atual}>VOCÊ ESTÁ AQUI!</Text>
          )}
        </TouchableOpacity>

        {no.evolucoes.length > 0 && (
          <View style={styles.filhosEvolucao}>
            <Text style={styles.setaEvolucao}>↓</Text>

            <View style={styles.listaFilhos}>
              {no.evolucoes.map((filho) => renderEvolucao(filho))}
            </View>
          </View>
        )}
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.numero}>
        Nº {pokemon.id.toString().padStart(3, '0')}
      </Text>

      <Text style={styles.titulo}>
        {pokemon.name.toUpperCase()}
      </Text>

      <View style={styles.imagemCard}>
        <Image
          source={{
            uri:
              pokemon.sprites.other['official-artwork'].front_default ||
              pokemon.sprites.front_default,
          }}
          style={styles.imagem}
        />
      </View>

      <View style={styles.tipos}>
        {pokemon.types.map((item) => (
          <View
            key={item.type.name}
            style={[
              styles.tipo,
              {
                backgroundColor:
                  coresTipos[item.type.name] || '#DDD',
              },
            ]}
          >
            <Text style={styles.textoTipo}>
              {item.type.name.toUpperCase()}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.medidas}>
        <View style={styles.medidaCard}>
          <Text style={styles.medidaTitulo}>ALTURA</Text>
          <Text style={styles.medidaValor}>
            {pokemon.height / 10} m
          </Text>
        </View>

        <View style={styles.medidaCard}>
          <Text style={styles.medidaTitulo}>PESO</Text>
          <Text style={styles.medidaValor}>
            {pokemon.weight / 10} kg
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitulo}>📊 Atributos</Text>

        {atributos.map((atributo) => (
          <View key={atributo.nome} style={styles.atributo}>
            <View style={styles.linhaAtributo}>
              <Text style={styles.nomeAtributo}>
                {atributo.nome}
              </Text>

              <Text style={styles.valorAtributo}>
                {atributo.valor}
              </Text>
            </View>

            <View style={styles.barraFundo}>
              <View
                style={[
                  styles.barra,
                  {
                    width: `${Math.min(
                      atributo.valor / 255 * 100,
                      100
                    )}%`,
                  },
                ]}
              />
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitulo}>✨ Habilidades</Text>

        <Text style={styles.habilidades}>
          {habilidades || 'Não disponíveis'}
        </Text>
      </View>

      {/* LINHA EVOLUTIVA */}
      <View style={styles.card}>
        <Text style={styles.subtitulo}>🌸 Linha evolutiva</Text>

        {carregandoEvolucao ? (
          <ActivityIndicator size="large" color="#D8799E" />
        ) : erroEvolucao ? (
          <Text style={styles.habilidades}>
            Não foi possível carregar as evoluções.
          </Text>
        ) : linhaEvolutiva ? (
          <>
            <Text style={styles.textoAjuda}>
              Toque em um Pokémon para ver seus detalhes!
            </Text>

            <View style={styles.arvore}>
              {renderEvolucao(linhaEvolutiva)}
            </View>

            {linhaEvolutiva.evolucoes.length === 0 && (
              <Text style={styles.textoAjuda}>
                Este Pokémon não possui evoluções conhecidas.
              </Text>
            )}
          </>
        ) : null}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFF5F6',
    alignItems: 'center',
    padding: 20,
  },

  numero: {
    fontSize: 16,
    color: '#B58A9A',
    fontWeight: 'bold',
    marginTop: 10,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#D8799E',
    marginBottom: 15,
  },

  imagemCard: {
    backgroundColor: 'white',
    width: '100%',
    height: 240,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    marginBottom: 15,
  },

  imagem: {
    width: 220,
    height: 220,
    resizeMode: 'contain',
  },

  tipos: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },

  tipo: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
  },

  textoTipo: {
    color: '#55434A',
    fontWeight: 'bold',
    fontSize: 13,
  },

  medidas: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
    marginBottom: 15,
  },

  medidaCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 18,
    alignItems: 'center',
    elevation: 2,
  },

  medidaTitulo: {
    fontSize: 12,
    color: '#B58A9A',
    fontWeight: 'bold',
  },

  medidaValor: {
    fontSize: 20,
    color: '#D8799E',
    fontWeight: 'bold',
    marginTop: 5,
  },

  card: {
    backgroundColor: 'white',
    width: '100%',
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 2,
  },

  subtitulo: {
    fontSize: 20,
    color: '#D8799E',
    fontWeight: 'bold',
    marginBottom: 18,
  },

  atributo: {
    marginBottom: 14,
  },

  linhaAtributo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  nomeAtributo: {
    color: '#725C65',
    fontSize: 14,
  },

  valorAtributo: {
    color: '#D8799E',
    fontWeight: 'bold',
  },

  barraFundo: {
    height: 10,
    backgroundColor: '#F8E1E9',
    borderRadius: 10,
    overflow: 'hidden',
  },

  barra: {
    height: 10,
    backgroundColor: '#E99AB8',
    borderRadius: 10,
  },

  habilidades: {
    fontSize: 16,
    color: '#725C65',
    textTransform: 'capitalize',
    lineHeight: 25,
  },

  textoAjuda: {
    fontSize: 13,
    color: '#B58A9A',
    textAlign: 'center',
    marginBottom: 15,
  },

  arvore: {
    alignItems: 'center',
    width: '100%',
  },

  noEvolucao: {
    alignItems: 'center',
  },

  cardEvolucao: {
    backgroundColor: '#FFF3F6',
    borderWidth: 2,
    borderColor: '#F5D4E0',
    borderRadius: 18,
    padding: 10,
    width: 150,
    alignItems: 'center',
    marginVertical: 5,
  },

  evolucaoAtual: {
    borderColor: '#D8799E',
    backgroundColor: '#FFE6EF',
  },

  imagemEvolucao: {
    width: 105,
    height: 105,
    resizeMode: 'contain',
  },

  nomeEvolucao: {
    color: '#75465B',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
  },

  numeroEvolucao: {
    color: '#B58A9A',
    fontSize: 12,
    marginTop: 3,
  },

  atual: {
    color: '#D8799E',
    fontSize: 9,
    fontWeight: 'bold',
    marginTop: 5,
  },

  setaEvolucao: {
    color: '#D8799E',
    fontSize: 25,
    fontWeight: 'bold',
  },

  filhosEvolucao: {
    alignItems: 'center',
  },

  listaFilhos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
});
