import React, { useEffect, useState } from 'react';
import {
  StyleSheet, Text, TextInput, View, Image, TouchableOpacity, Alert, ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { salvarUsuario, mostrarLogUsuarios } from '../Auth';


export default function Login() {
  const [user, setUser] = useState('');
  const [senha, setSenha] = useState('');
  const [usuarios, setUsuarios] = useState<{ [key: string]: { senha: string } }>({});
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const carregarUsuarios = async () => {
      const usuariosSalvos = await AsyncStorage.getItem('usuarios');
      setUsuarios(usuariosSalvos ? JSON.parse(usuariosSalvos) : {});
    };

    carregarUsuarios();
  }, []);

  function sanitizeInput(input: string): string {
    return input.replace(/[<>{}"']/g, '');
  }

  const handleLogin = async () => {

    const usuarioSanitizado = sanitizeInput(user.trim());
    const senhaSanitizada = sanitizeInput(senha.trim());

    const usuarioExistente = usuarios[usuarioSanitizado];

    if (usuarioExistente && usuarioExistente.senha === senhaSanitizada) {

      await AsyncStorage.setItem('@user', JSON.stringify({ user: usuarioSanitizado }));
      await salvarUsuario(usuarioSanitizado);


      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    } else {
      Alert.alert('Erro', 'Credenciais inválidas.');
    }
  };

  return (
    <LinearGradient
      colors={['#2D2D2D', '#0A0909']}
      style={styles.container}
    >
      <View style={styles.loginBox}>
        <Image source={require('../assets/Logo.png')} style={styles.logo} />

        <TextInput
          placeholder="Nome de usuário:"
          placeholderTextColor="#CCCCCC"
          style={styles.input}
          value={user}
          onChangeText={setUser}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <TextInput
          placeholder="Senha:"
          placeholderTextColor="#CCCCCC"
          secureTextEntry
          style={styles.input}
          value={senha}
          onChangeText={setSenha}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
          <Text style={styles.registerText}>Não possui conta? Cadastre-se!</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loginBox: {
    width: 250,
    alignItems: 'center',
    padding: 20,
    alignSelf: 'center',
    marginTop: '40%',
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 30,
    resizeMode: 'contain',
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#CCCCCC',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: '#FFFFFF',
  },
  button: {
    backgroundColor: '#F2F0E6',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginTop: 10,
  },
  buttonText: {
    color: '#000000',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  registerText: {
    marginTop: 30,
    color: '#FFFFFF',
    fontSize: 12,
  },
});