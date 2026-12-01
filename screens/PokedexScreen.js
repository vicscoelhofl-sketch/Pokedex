
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

const cores = {
  fire: '#FFAD9E',
  water: '#91C9F7',
  grass: '#A8DDB0',
  electric: '#F9DF8A',
  psychic: '#E9A9D2',
  ice: '#A8E3E5',
  dragon: '#B6A0E8',
  fairy: '#F5BBD6',
  normal: '#D6D1C4',
  bug: '#B9D67D',
  poison: '#C5A0D9',
  ground: '#E6C59A',
  rock: '#CBBE9A',
  fighting: '#E9A28D',
  ghost: '#AAA0D6',
  dark: '#A69B9B',
  steel: '#B9C6D4',
  flying: '#B7C9EF',
};

export default function PokedexScreen({ navigation }) {
  const [pokemon, setPokemon] = useState([]);
  const [carregando, setCarregando] = useState(true);

  async function buscarPokemon() {
    setCarregando(true);

    try {
      // Sorteia 20 números diferentes entre 1 e 1025
      const numeros = new Set();

      while (numeros.size < 20) {
        numeros.add(Math.floor(Math.random() * 1025) + 1);
      }

      const lista = await Promise.all(
        Array.from(numeros).map(async (numero) => {
          const resposta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${numero}`
          );

          if (!resposta.ok) {
            throw new Error('Erro ao buscar Pokémon');
          }

          return await resposta.json();
        })
      );

      setPokemon(lista);

    } catch (erro) {
      console.log('Erro:', erro);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    buscarPokemon();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemon}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.titulo}>Pokédex ♡</Text>

            <Text style={styles.subtitulo}>
              Descubra novos Pokémon!
            </Text>

            <TouchableOpacity
              style={styles.botao}
              onPress={buscarPokemon}
              disabled={carregando}
            >
              <Text style={styles.textoBotao}>
                {carregando ? 'Sorteando...' : '↻ Sortear novos Pokémon'}
              </Text>
            </TouchableOpacity>
          </View>
        }
        ListEmptyComponent={
          carregando ? (
            <ActivityIndicator size="large" color="#E9829C" />
          ) : (
            <Text style={styles.subtitulo}>
              Não foi possível carregar os Pokémon.
            </Text>
          )
        }
        renderItem={({ item }) => {
          const tipo = item.types[0].type.name;

          return (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() =>
                navigation.navigate('Details', { pokemon: item })
              }
            >
              <View
                style={[
                  styles.imagemFundo,
                  { backgroundColor: cores[tipo] || '#E8D9DE' },
                ]}
              >
                <Image
                  source={{ uri: item.sprites.front_default }}
                  style={styles.imagem}
                />
              </View>

              <Text style={styles.numero}>
                #{item.id.toString().padStart(3, '0')}
              </Text>

              <Text style={styles.nome}>
                {item.name.toUpperCase()}
              </Text>

              <Text
                style={[
                  styles.tipo,
                  { backgroundColor: cores[tipo] || '#E8D9DE' },
                ]}
              >
                {tipo.toUpperCase()}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F6',
  },

  lista: {
    padding: 12,
  },

  header: {
    paddingVertical: 20,
    paddingHorizontal: 8,
    alignItems: 'center',
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#D96F8B',
  },

  subtitulo: {
    fontSize: 14,
    color: '#A98A94',
    marginTop: 5,
    textAlign: 'center',
  },

  botao: {
    backgroundColor: '#E88BA3',
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 25,
    marginTop: 18,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 8,
    padding: 12,
    borderRadius: 22,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#D99AAA',
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },

  imagemFundo: {
    width: '100%',
    height: 115,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },

  imagem: {
    width: 110,
    height: 110,
  },

  numero: {
    color: '#B9A5AC',
    fontSize: 12,
    marginTop: 10,
  },

  nome: {
    color: '#775963',
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 4,
  },

  tipo: {
    overflow: 'hidden',
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 8,
  },
});
