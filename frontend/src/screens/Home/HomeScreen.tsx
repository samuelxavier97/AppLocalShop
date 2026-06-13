import { View, FlatList, ActivityIndicator, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useLojas } from '../../hooks/useLojas';
import LojaCard from '../../components/LojaCard';
import { styles } from './StyleHome';
import { RootStackParamList } from '../../types';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const { lojas, loading } = useLojas();
  const navigation = useNavigation<HomeScreenNavigationProp>();

  if (loading) {
    return (
      <View style={loadingStyles.container}>
        <ActivityIndicator size="large" color="#0257c7" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {lojas.length === 0 ? (
        <View style={loadingStyles.emptyContainer}>
          <Text style={loadingStyles.emptyText}>Nenhuma loja cadastrada ainda.</Text>
          <Text style={loadingStyles.emptySubtext}>Toque em + para adicionar a primeira!</Text>
        </View>
      ) : (
        <FlatList
          data={lojas}
          renderItem={({ item }) => <LojaCard loja={item} />}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16 }}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CadastroLoja')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const loadingStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
});
