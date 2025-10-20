import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import CustomButton from '../components/CustomButton';
import { addUser } from '../services/firestoreService';
import Toast from 'react-native-toast-message';

export default function AddUserScreen({ navigation }: any) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [idade, setIdade] = useState('');
  const [cidade, setCidade] = useState('');

  const save = async () => {
    if (!nome || !email) {
      Alert.alert('Erro', 'Nome e email são obrigatórios');
      return;
    }
    try {
      await addUser({ nome, email, idade: Number(idade) || null, cidade });
      Toast.show({ type: 'success', text1: 'Usuário adicionado' });
      navigation.goBack();
    } catch (e:any) {
      Alert.alert('Erro', e.message || 'Não foi possível adicionar');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo usuário</Text>
      <TextInput style={styles.input} placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize='none' />
      <TextInput style={styles.input} placeholder="Idade" value={idade} onChangeText={setIdade} keyboardType='numeric' />
      <TextInput style={styles.input} placeholder="Cidade" value={cidade} onChangeText={setCidade} />
      <CustomButton title="Salvar" onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:16 },
  title: { fontSize:20, fontWeight:'700', marginBottom:12 },
  input: { borderWidth:1, borderColor:'#ddd', padding:12, borderRadius:8, marginVertical:8 }
});
