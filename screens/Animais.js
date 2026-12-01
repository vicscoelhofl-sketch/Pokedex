
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking
} from 'react-native';

const animais = [
  {
    nome: 'Cachorros 🐶',
    descricao: 'Companheiros leais, conhecidos por sua inteligência e amizade.',
    imagem: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=500'
  },
  {
    nome: 'Gatos 🐱',
    descricao: 'Animais independentes, curiosos e muito carinhosos.',
    imagem: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500'
  },
  {
    nome: 'Coelhos 🐰',
    descricao: 'Pequenos mamíferos herbívoros que precisam de espaço e cuidados.',
    imagem: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=500'
  },
  {
    nome: 'Cavalos 🐴',
    descricao: 'Animais fortes e sociáveis, domesticados há milhares de anos.',
    imagem: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=500'
  },
  {
    nome: 'Galinhas 🐔',
    descricao: 'Aves domesticadas, criadas principalmente por seus ovos.',
    imagem: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=500'
  }
];

export default function Animais() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.emoji}>🌿 🐾 🌿</Text>
        <Text style={styles.titulo}>Animais Domesticados</Text>
        <Text style={styles.subtitulo}>
          Conhecendo nossos companheiros!
        </Text>
      </View>

      <View style={styles.introducao}>
        <Text style={styles.tituloSecao}>O que são?</Text>
        <Text style={styles.texto}>
          Animais domesticados são aqueles que passaram por um
          longo processo de convivência e adaptação com os seres
          humanos, sendo criados para companhia, alimentação,
          transporte e outras atividades.
        </Text>
      </View>

      <Text style={styles.tituloSecao}>Conheça alguns deles 🐾</Text>

      {animais.map((animal, index) => (
        <View style={styles.card} key={index}>
          <Image
            source={{ uri: animal.imagem }}
            style={styles.imagem}
          />
          <Text style={styles.nome}>{animal.nome}</Text>
          <Text style={styles.texto}>{animal.descricao}</Text>
        </View>
      ))}

      <View style={styles.cuidados}>
        <Text style={styles.tituloSecao}>💚 Cuidados importantes</Text>
        <Text style={styles.texto}>
          • Oferecer alimentação adequada.
          {'\n'}• Garantir água limpa e abrigo.
          {'\n'}• Cuidar da saúde e higiene.
          {'\n'}• Respeitar o espaço e comportamento de cada animal.
        </Text>
      </View>

      <View style={styles.links}>
        <Text style={styles.tituloSecao}>📚 Saiba mais!</Text>

        <TouchableOpacity onPress={() =>
          Linking.openURL('https://www.youtube.com/results?search_query=animais+domesticados')
        }>
          <Text style={styles.link}>▶ Vídeos sobre animais domesticados</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() =>
          Linking.openURL('https://www.youtube.com/results?search_query=historia+da+domesticacao+dos+animais')
        }>
          <Text style={styles.link}>▶ História da domesticação dos animais</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() =>
          Linking.openURL('https://www.youtube.com/results?search_query=cuidados+com+animais+de+estimacao')
        }>
          <Text style={styles.link}>▶ Como cuidar dos animais</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.final}>
        Cuidar dos animais é também cuidar da vida! 💚
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8EE',
  },
  header: {
    backgroundColor: '#DDEBCF',
    padding: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  emoji: {
    fontSize: 30,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#426044',
    textAlign: 'center',
  },
  subtitulo: {
    color: '#647B60',
    marginTop: 8,
    fontSize: 15,
  },
  introducao: {
    backgroundColor: '#FFFFFF',
    margin: 18,
    padding: 18,
    borderRadius: 18,
  },
  tituloSecao: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#426044',
    margin: 18,
  },
  texto: {
    fontSize: 15,
    color: '#526052',
    lineHeight: 23,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginBottom: 18,
    padding: 14,
    borderRadius: 18,
    elevation: 3,
  },
  imagem: {
    width: '100%',
    height: 170,
    borderRadius: 12,
  },
  nome: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#527451',
    marginTop: 12,
    marginBottom: 6,
  },
  cuidados: {
    backgroundColor: '#E4EEDB',
    margin: 18,
    padding: 15,
    borderRadius: 18,
  },
  links: {
    backgroundColor: '#FFFFFF',
    margin: 18,
    padding: 15,
    borderRadius: 18,
  },
  link: {
    color: '#527C54',
    fontSize: 15,
    marginVertical: 10,
    textDecorationLine: 'underline',
  },
  final: {
    textAlign: 'center',
    color: '#527451',
    fontWeight: 'bold',
    fontSize: 16,
    margin: 25,
  },
});
