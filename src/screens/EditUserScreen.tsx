import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import CustomButton from '../components/CustomButton';
import { updateUser, deleteUser } from '../services/firestoreService';
import Toast from 'react-native-toast-message';

export default function EditUserScreen({ route, navigation }: any) {
  const { user } = route.params;
  const [nome, setNome] = useState(user.nome || '');
  const [email, setEmail] = useState(user.email || '');
  const [idade, setIdade] = useState(user.idade ? String(user.idade) : '');
  const [cidade, setCidade] = useState(user.cidade || '');

  const save = async () => {
    if (!nome || !email) {
      Alert.alert('Erro', 'Nome e email são obrigatórios');
      return;
    }
    try {
      await updateUser(user.id, { nome, email, idade: Number(idade) || null, cidade });
      Toast.show({ type: 'success', text1: 'Usuário atualizado' });
      navigation.goBack();
    } catch (e:any) {
      Alert.alert('Erro', e.message || 'Não foi possível atualizar');
    }
  };

  const remove = () => {
    Alert.alert('Confirmar', 'Deseja excluir este usuário?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: async () => {
        try {
          await deleteUser(user.id);
          Toast.show({ type: 'success', text1: 'Usuário excluído' });
          navigation.navigate('Home');
        } catch (e:any) {
          Alert.alert('Erro', e.message || 'Não foi possível excluir');
        }
      }},
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar usuário</Text>
      <TextInput style={styles.input} placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize='none' />
      <TextInput style={styles.input} placeholder="Idade" value={idade} onChangeText={setIdade} keyboardType='numeric' />
      <TextInput style={styles.input} placeholder="Cidade" value={cidade} onChangeText={setCidade} />
      <CustomButton title="Salvar" onPress={save} />
      <CustomButton title="Excluir" onPress={remove} style={{backgroundColor:'#ff4d4f'}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:16 },
  title: { fontSize:20, fontWeight:'700', marginBottom:12 },
  input: { borderWidth:1, borderColor:'#ddd', padding:12, borderRadius:8, marginVertical:8 }
});
