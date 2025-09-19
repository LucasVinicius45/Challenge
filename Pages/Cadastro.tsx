import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { salvarUsuario } from '../Auth';

export default function Cadastro() {
  const [user, setUser] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  function sanitizeInput(input: string): string {
    return input.replace(/[<>{}"'`]/g, '');
  }

  const handleCadastro = async () => {
    const usuarioSanitizado = sanitizeInput(user.trim());
    const senhaSanitizada = sanitizeInput(senha.trim());
    const confirmarSenhaSanitizada = sanitizeInput(confirmarSenha.trim());

    if (!usuarioSanitizado || !senhaSanitizada || !confirmarSenhaSanitizada) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    if (senhaSanitizada !== confirmarSenhaSanitizada) {
      Alert.alert('Erro', 'As senhas não coincidem!');
      return;
    }


    const usuariosData = await AsyncStorage.getItem('usuarios');
    const usuarios = usuariosData ? JSON.parse(usuariosData) : {};

    if (usuarios[usuarioSanitizado]) {
      Alert.alert('Erro', 'Usuário já cadastrado!');
      return;
    }

    usuarios[usuarioSanitizado] = { senha: senhaSanitizada };

    await AsyncStorage.setItem('usuarios', JSON.stringify(usuarios));
    await AsyncStorage.setItem('@user', JSON.stringify({ user: usuarioSanitizado }));
    await salvarUsuario(usuarioSanitizado);
  Alert.alert('Sucesso', 'Usuário cadastrado com sucesso!');
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <LinearGradient
      colors={['#2D2D2D', '#0A0909']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Image source={require('../assets/Logo.png')} style={styles.logo} />

        <Text style={styles.label}>Nome de usuário:</Text>
        <TextInput
          style={styles.input}
          value={user}
          onChangeText={(text) => setUser(sanitizeInput(text))}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={styles.label}>Senha:</Text>
        <TextInput
          style={styles.input}
          secureTextEntry
          value={senha}
          onChangeText={(text) => setSenha(sanitizeInput(text))}
        />

        <Text style={styles.label}>Confirmar Senha:</Text>
        <TextInput
          style={styles.input}
          secureTextEntry
          value={confirmarSenha}
          onChangeText={(text) => setConfirmarSenha(sanitizeInput(text))}
        />

        <TouchableOpacity style={styles.button} onPress={handleCadastro}>
          <Text style={styles.buttonText}>Cadastrar</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  content: {
    marginTop: 60,
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 40,
    resizeMode: 'contain',
  },
  label: {
    color: '#FFFFFF',
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginBottom: 5,
  },
  input: {
    width: '90%',
    height: 45,
    borderColor: '#FFFFFF',
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 20,
    color: '#FFFFFF',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#F2F0E6',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginTop: 10,
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
  },
});
