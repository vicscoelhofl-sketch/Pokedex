
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.topo}>
        <Text style={styles.miniTitulo}>
          ✦ POKÉMON WORLD ✦
        </Text>
      </View>

      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Pokédex</Text>

        <Text style={styles.subtitulo}>
          Seu pequeno guia pelo mundo Pokémon!
        </Text>

        <View style={styles.imagemFundo}>
          <Image
            source={{
              uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
            }}
            style={styles.pikachu}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.mensagem}>
          Descubra novos Pokémon, conheça suas habilidades
          e encontre seus favoritos!
        </Text>

        {/* BOTÃO POKEDEX */}
        <TouchableOpacity
          style={styles.botao}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Pokedex')}
        >
          <Text style={styles.textoBotao}>
            Explorar Pokémon ♡
          </Text>
        </TouchableOpacity>

        {/* BOTÃO TEMA LIVRE */}
        <TouchableOpacity
          style={styles.botaoTema}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('TemaLivre')}
        >
          <Text style={styles.textoBotaoTema}>
            ✨ Tema Livre
          </Text>
        </TouchableOpacity>

        {/* BOTÃO ANIMAIS DOMESTICADOS */}
        <TouchableOpacity
          style={styles.botaoAnimais}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Animais')}
        >
          <Text style={styles.textoBotaoAnimais}>
            🐾 Animais Domesticados
          </Text>
        </TouchableOpacity>

        <Text style={styles.rodape}>
          Feito com carinho para treinadores Pokémon ✨
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF1F4',
    padding: 25,
    justifyContent: 'center',
  },

  topo: {
    position: 'absolute',
    top: 65,
    alignSelf: 'center',
  },

  miniTitulo: {
    color: '#D98BA0',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 3,
  },

  conteudo: {
    alignItems: 'center',
  },

  titulo: {
    fontSize: 43,
    fontWeight: 'bold',
    color: '#D96F8B',
    letterSpacing: 1,
  },

  subtitulo: {
    fontSize: 15,
    color: '#A98791',
    marginTop: 8,
    textAlign: 'center',
  },

  imagemFundo: {
    width: 245,
    height: 245,
    backgroundColor: '#FFE0E8',
    borderRadius: 125,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 30,
  },

  pikachu: {
    width: 220,
    height: 220,
  },

  mensagem: {
    fontSize: 14,
    color: '#987783',
    textAlign: 'center',
    lineHeight: 23,
    marginHorizontal: 10,
    marginBottom: 28,
  },

  botao: {
    backgroundColor: '#E88BA3',
    paddingVertical: 17,
    paddingHorizontal: 35,
    borderRadius: 30,
    elevation: 3,
    shadowColor: '#C66B85',
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  botaoTema: {
    backgroundColor: '#F8DCE7',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 30,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#EFC2D1',
  },

  textoBotaoTema: {
    color: '#B85C83',
    fontSize: 15,
    fontWeight: 'bold',
  },

  botaoAnimais: {
    backgroundColor: '#E5EEDC',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 30,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#C9DDBF',
  },

  textoBotaoAnimais: {
    color: '#64845D',
    fontSize: 15,
    fontWeight: 'bold',
  },

  rodape: {
    color: '#C49AA6',
    fontSize: 11,
    marginTop: 25,
    textAlign: 'center',
  },
});
