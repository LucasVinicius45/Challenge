import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigationHandler, mostrarLogUsuarios } from '../Auth';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const screenWidth = Dimensions.get('window').width - 40;

export default function Home() {
  const { navi } = useNavigationHandler();

  const [meta, setMeta] = useState({ nome: '', valor: 0 });
  const [horasSemana, setHorasSemana] = useState(0);

  const economiaMensal = 200;

  useFocusEffect(
    useCallback(() => {
      const carregarDados = async () => {
        try {
          const metaData = await AsyncStorage.getItem('meta');
          if (metaData) setMeta(JSON.parse(metaData));

          const horasData = await AsyncStorage.getItem('horasApostando');
          if (horasData) {
            const horas = JSON.parse(horasData);
            setHorasSemana(horas.sem4 || 0);
          }
        } catch (error) {
          console.error(error);
          Alert.alert('Erro', 'Erro ao carregar dados');
        }
      };

      carregarDados();
    }, [])
  );

  const handleLogout = async () => {
    await mostrarLogUsuarios();
    await AsyncStorage.removeItem('@user');
    navi('Login');
  };

  return (
    <LinearGradient colors={['#2D2D2D', '#0A0909']} style={styles.container}>

      <View style={styles.initialcard}>
        <Text style={styles.title}>Meta de gastos com apostas esse mês:</Text>
        <Text style={styles.valorMeta}>R$300,00</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>
          Com base na análise do seu perfil, seu padrão de apostas compulsivas é:
        </Text>
        <View style={styles.perfilContainer}>
          <View style={styles.perfilBox}><Text style={styles.perfilText}>Baixo</Text></View>
          <View style={[styles.perfilBox, styles.perfilSelecionado]}>
            <Text style={[styles.perfilTextSelecionado]}>Médio</Text>
          </View>
          <View style={styles.perfilBox}><Text style={styles.perfilText}>Alto</Text></View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Horas apostando essa semana:</Text>
        <Text style={styles.horasNumero}>{horasSemana}</Text>
        <Text style={styles.mensagem}>
          Parabéns, você apostou {horasSemana} hora(s) a menos essa semana!
        </Text>
        <TouchableOpacity
          style={styles.detalhesButton}
          onPress={() => navi('Horas')}
        >
          <Text style={styles.detalhesText}>Detalhes</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>
          Se você economizasse R${economiaMensal},00 por mês, esses seriam os resultados:
        </Text>
        <Text style={styles.resultado}>
          • 6 meses → R${economiaMensal * 6},00
        </Text>
        <Text style={styles.resultado}>
          • 12 meses → R${economiaMensal * 12},00
        </Text>
        <Text style={styles.resultado}>
          • 24 meses → R${economiaMensal * 24},00
        </Text>
        <Text style={styles.resultado}>
          {meta.valor > 0 ? `${Math.round(((economiaMensal * 24) / meta.valor) * 100)}% de um ${meta.nome}` : ''}
        </Text>

        <TouchableOpacity style={styles.trocarButton} onPress={() => navi('Meta')}>
          <Text style={styles.trocarText}>Trocar meta</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.trocarButton} onPress={handleLogout}>
          <Text style={styles.trocarText}>Logout</Text>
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
  initialcard: {
    marginTop: 30,
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  title: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 10,
  },
  valorMeta: {
    color: '#00A3FF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  perfilContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  perfilBox: {
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  perfilSelecionado: {
    backgroundColor: '#00A3FF',
    borderColor: '#00A3FF',
  },
  perfilText: {
    color: '#FFF',
  },
  perfilTextSelecionado: {
    color: '#000',
    fontWeight: 'bold',
  },
  horasNumero: {
    color: '#00A3FF',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 8,
  },
  mensagem: {
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  detalhesButton: {
    backgroundColor: '#DDD',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 16,
    alignSelf: 'center',
  },
  detalhesText: {
    color: '#000',
    fontWeight: '600',
  },
  resultado: {
    color: '#FFF',
    marginTop: 4,
  },
  trocarButton: {
    marginTop: 12,
    alignSelf: 'center',
  },
  trocarText: {
    color: '#00A3FF',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
