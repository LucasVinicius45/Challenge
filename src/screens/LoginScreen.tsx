import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { auth } from '../services/firebaseConfig';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import CustomButton from '../components/CustomButton';
import Toast from 'react-native-toast-message';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signIn = async () => {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      Toast.show({ type: 'success', text1: 'Login realizado com sucesso' });
      navigation.replace('Home');
    } catch (e: any) {
      Alert.alert('Erro ao entrar', e.message || 'Verifique suas credenciais');
    }
  };

  const signUp = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      Toast.show({ type: 'success', text1: 'Conta criada com sucesso' });
      navigation.replace('Home');
    } catch (e: any) {
      Alert.alert('Erro ao registrar', e.message || 'Não foi possível criar conta');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Challenge - Login</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry />
      <CustomButton title="Entrar" onPress={signIn} />
      <TouchableOpacity onPress={signUp} style={{marginTop:8}}>
        <Text style={{color:'#666'}}>Criar conta (ou use sua conta do Firebase)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20 },
  title: { fontSize:22, fontWeight:'700', marginBottom:20 },
  input: { width:'100%', borderWidth:1, borderColor:'#ddd', padding:12, borderRadius:8, marginVertical:8 }
});
