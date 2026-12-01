
import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';

export default function TemaLivreScreen() {
  const videos = [
    {
      nome: 'Pusheen Breads: A Documentary',
      url: 'https://www.youtube.com/results?search_query=Pusheen+Breads+A+Documentary',
    },
    {
      nome: 'A Pusheen Bakery Christmas',
      url: 'https://www.youtube.com/results?search_query=A+Pusheen+Bakery+Christmas',
    },
    {
      nome: "Pip's Present",
      url: 'https://www.youtube.com/results?search_query=Pusheen+Pip%27s+Present',
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.miniTitulo}>
        ✦ UM POUQUINHO DE HISTÓRIA ✦
      </Text>

      <Text style={styles.titulo}>
        PUSHEEN
      </Text>

      <Text style={styles.subtitulo}>
        A história da gatinha mais fofinha da internet ♡
      </Text>

      {/* IMAGEM PRINCIPAL */}
      <View style={styles.imagemCard}>
        <Image
          source={{
            uri: 'https://cdn.shopify.com/s/files/1/0057/8182/files/About-Page-Graphic-Shopify-Page.png?v=1787088596',
          }}
          style={styles.imagemPrincipal}
          resizeMode="contain"
        />
      </View>

      {/* INTRODUÇÃO */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          🐱 Quem é Pusheen?
        </Text>

        <Text style={styles.texto}>
          Pusheen é uma gatinha cinza e listrada,
          conhecida por sua personalidade divertida,
          seu amor por comida e suas aventuras.
          Ela conquistou fãs no mundo inteiro!
        </Text>
      </View>

      {/* CRIAÇÃO */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          ✏️ Como tudo começou
        </Text>

        <Text style={styles.texto}>
          Pusheen foi criada por Claire Belton,
          junto com Andrew Duff, e apareceu pela
          primeira vez em 2010, em uma série de
          quadrinhos chamada Everyday Cute.
        </Text>

        <Text style={styles.texto}>
          A personagem foi inspirada em uma gatinha
          de estimação de Claire.
        </Text>
      </View>

      {/* LINHA DO TEMPO */}
      <Text style={styles.secaoTitulo}>
        ♡ A história ao longo dos anos
      </Text>

      <View style={styles.timelineCard}>
        <Text style={styles.ano}>2010 ✨</Text>
        <Text style={styles.texto}>
          Primeira aparição de Pusheen nos quadrinhos
          Everyday Cute.
        </Text>
      </View>

      <View style={styles.timelineCard}>
        <Text style={styles.ano}>2011 🌷</Text>
        <Text style={styles.texto}>
          Pusheen ganhou um espaço próprio na internet,
          com um blog dedicado às suas aventuras.
        </Text>
      </View>

      <View style={styles.timelineCard}>
        <Text style={styles.ano}>2013 📖</Text>
        <Text style={styles.texto}>
          Foi publicado o livro I Am Pusheen the Cat.
          No mesmo ano, seus adesivos chegaram ao
          Facebook!
        </Text>
      </View>

      {/* LIVRO */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          📚 I Am Pusheen the Cat
        </Text>

        <Image
          source={{
            uri: 'https://pusheen.com/cdn/shop/products/Pusheen_book_004.png?v=1568675082&width=1445',
          }}
          style={styles.imagemLivro}
          resizeMode="contain"
        />

        <Text style={styles.texto}>
          Em 2013, Claire Belton publicou uma coleção
          de quadrinhos da personagem. O livro apresenta
          várias situações engraçadas do cotidiano
          de Pusheen.
        </Text>

        <Image
          source={{
            uri: 'https://pusheen.com/cdn/shop/products/Pusheen_book_000.png?v=1568675082&width=1445',
          }}
          style={styles.imagemLivro}
          resizeMode="contain"
        />
      </View>

      {/* ATUALIDADE */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          💗 Pusheen atualmente
        </Text>

        <Text style={styles.texto}>
          Hoje, Pusheen é conhecida mundialmente
          por seus quadrinhos, GIFs, adesivos,
          livros, pelúcias e diversos produtos.
          Sua marca continua conquistando novos fãs!
        </Text>
      </View>

      {/* VÍDEOS */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          🎬 Vídeos da Pusheen
        </Text>

        <Text style={styles.texto}>
          Que tal assistir algumas animações
          da nossa gatinha favorita?
        </Text>

        {videos.map((video) => (
          <TouchableOpacity
            key={video.nome}
            style={styles.videoBotao}
            activeOpacity={0.8}
            onPress={() => Linking.openURL(video.url)}
          >
            <Text style={styles.videoTexto}>
              ▶ {video.nome}
            </Text>

            <Text style={styles.videoLegenda}>
              Assistir no YouTube ↗
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.rodape}>
        Feito com carinho ♡
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFF1F5',
    alignItems: 'center',
    padding: 20,
  },

  miniTitulo: {
    color: '#C58BA5',
    fontSize: 11,
    letterSpacing: 3,
    marginTop: 15,
  },

  titulo: {
    color: '#C47D9B',
    fontSize: 38,
    fontWeight: 'bold',
    marginTop: 8,
  },

  subtitulo: {
    color: '#A9798D',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 22,
  },

  imagemCard: {
    backgroundColor: '#F9DCE8',
    width: '100%',
    height: 190,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    overflow: 'hidden',
  },

  imagemPrincipal: {
    width: '95%',
    height: '95%',
  },

  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    elevation: 2,
  },

  cardTitulo: {
    color: '#C47D9B',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  texto: {
    color: '#947785',
    fontSize: 14,
    lineHeight: 23,
    marginBottom: 8,
  },

  secaoTitulo: {
    color: '#C47D9B',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 15,
  },

  timelineCard: {
    backgroundColor: '#F9DCE8',
    width: '100%',
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,
  },

  ano: {
    color: '#B86F91',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  imagemLivro: {
    width: '100%',
    height: 230,
    marginBottom: 15,
    borderRadius: 12,
  },

  videoBotao: {
    backgroundColor: '#FFF0F5',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
  },

  videoTexto: {
    color: '#B86F91',
    fontWeight: 'bold',
    fontSize: 14,
  },

  videoLegenda: {
    color: '#A98791',
    fontSize: 12,
    marginTop: 6,
  },

  rodape: {
    color: '#C49AA6',
    marginTop: 15,
    marginBottom: 20,
    fontSize: 12,
  },
});
