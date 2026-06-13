import { View, Text, Image, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { LojaServices } from '../../services/api';
import { styles } from './StyleDetalhes';

const DESCRICAO_PADRAO = 'Nenhuma descrição disponível para este local.';

export default function LojaDetalhes({ route, navigation }) {
  const { loja } = route.params;

  const handleDeletar = () => {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja remover "${loja.nome}"? Esta ação não pode ser desfeita.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: async () => {
            try {
              await LojaServices.deletarLoja(loja.id);
              Alert.alert('Sucesso', 'Local removido com sucesso!', [
                { text: 'OK', onPress: () => navigation.goBack() },
              ]);
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível remover este local.');
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: loja.imagem }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.nome}>{loja.nome}</Text>
        <Text style={styles.categoria}>{loja.categoria}</Text>
        <Text style={styles.descricao}>
          {loja.descricao?.trim() ? loja.descricao : DESCRICAO_PADRAO}
        </Text>

        <TouchableOpacity
          style={styles.botaoEditar}
          onPress={() => navigation.navigate('EditarLoja', { loja })}
        >
          <Text style={styles.botaoTexto}>✏️ Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoDeletar} onPress={handleDeletar}>
          <Text style={styles.botaoTexto}>🗑️ Remover</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoVoltar} onPress={() => navigation.goBack()}>
          <Text style={styles.botaoTexto}>← Voltar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
