
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { listarProdutos } from '../api';
import { useFavoritos } from '../context/FavoritosContext';

export default function ListaScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const { favoritos, alternarFavorito } = useFavoritos();

  useEffect(() => {
    async function carregarProdutos() {
      try {
        setCarregando(true);
        setErro('');

        const dados = await listarProdutos();
        setProdutos(dados);
      } catch (error) {
        setErro(
          'Não foi possível carregar os produtos. Verifique sua conexão com a internet.'
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarProdutos();
  }, []);

  if (carregando) {
    return (
      <View style={styles.estado}>
        <ActivityIndicator size="large" />
        <Text style={styles.mensagem}>Carregando...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.estado}>
        <Text style={styles.erro}>{erro}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Pressable
          style={styles.item}
          onPress={() =>
            navigation.navigate('Detalhe', { produtoId: item.id })
          }
        >
          <Text style={styles.titulo}>{item.title}</Text>
          <Text>R$ {item.price}</Text>

          <Pressable onPress={() => alternarFavorito(item.id)}>
            <Text>
              {favoritos.includes(item.id) ? '★ Favorito' : '☆ Favoritar'}
            </Text>
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  estado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  mensagem: {
    marginTop: 12,
    fontSize: 16,
  },
  erro: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
  },
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
