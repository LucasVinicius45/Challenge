import React, { useState } from 'react';
import {
  StyleSheet, Text, TextInput, View, TouchableOpacity, Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AtivarMeta() {
  const [nomeMeta, setNomeMeta] = useState('');
  const [valorMeta, setValorMeta] = useState('');
  const navigation = useNavigation();

  function sanitizeInput(input: string): string {
    return input.replace(/[<>{}"']/g, '');
  }

  const ativarMeta = async () => {
    if (!nomeMeta || !valorMeta) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    const meta = {
      nome: sanitizeInput(nomeMeta.trim()),
      valor: Number(sanitizeInput(valorMeta)),
    };

    if (isNaN(meta.valor) || meta.valor <= 0) {
      Alert.alert('Erro', 'Insira um valor numérico válido para a meta.');
      return;
    }


     await AsyncStorage.setItem('meta', JSON.stringify(meta));
    Alert.alert('Meta ativada', `Meta "${meta.nome}" com valor de R$ ${meta.valor}`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);

  };

  return (
    <LinearGradient
      colors={['#2D2D2D', '#0A0909']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.container}
    >
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.label}>Nome da meta:</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          placeholderTextColor="#AAA"
          value={nomeMeta}
          onChangeText={setNomeMeta}
        />

        <Text style={styles.label}>Valor:</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          placeholderTextColor="#AAA"
          keyboardType="numeric"
          value={valorMeta}
          onChangeText={setValorMeta}
        />

        <TouchableOpacity style={styles.button} onPress={ativarMeta}>
          <Text style={styles.buttonText}>Ativar meta</Text>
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
  backButton: {
    marginTop: 40,
    marginBottom: 20,
  },
  content: {
    marginTop: 40,
    alignItems: 'center',
  },
  label: {
    color: '#FFFFFF',
    alignSelf: 'flex-start',
    marginLeft: 15,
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
