import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BarChart } from 'react-native-chart-kit';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const screenWidth = Dimensions.get('window').width - 40;

export default function DetalhesHorasScreen() {
  const [dadosHoras, setDadosHoras] = useState({ sem1: 0, sem2: 0, sem3: 0, sem4: 0 });
  const [bloqueado, setBloqueado] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {

      const horasSalvas = await AsyncStorage.getItem('horasApostando');
      if (horasSalvas) setDadosHoras(JSON.parse(horasSalvas));

      const bloqueioSalvo = await AsyncStorage.getItem('bloqueio');
      if (bloqueioSalvo !== null) {
        setBloqueado(JSON.parse(bloqueioSalvo));
      }
    })();
  }, []);

  const alternarBloqueio = async () => {

    const novoEstado = !bloqueado;
    setBloqueado(novoEstado);
    await AsyncStorage.setItem('bloqueio', JSON.stringify(novoEstado));

  };

  return (
    <LinearGradient colors={['#2D2D2D', '#0A0909']} style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.title}>Horas apostando por semana:</Text>
        <BarChart
          data={{
            labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
            datasets: [
              {
                data: [
                  dadosHoras.sem1,
                  dadosHoras.sem2,
                  dadosHoras.sem3,
                  dadosHoras.sem4,
                ],
              },
            ],
          }}
          width={screenWidth}
          height={200}
          yAxisLabel=""
          yAxisSuffix="h"
          chartConfig={{
            backgroundColor: '#000',
            backgroundGradientFrom: '#1E1E1E',
            backgroundGradientTo: '#1E1E1E',
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
            labelColor: () => '#FFF',
          }}
          style={{ borderRadius: 16 }}
        />
      </View>

      <View style={styles.cardBloqueio}>
        <Text style={styles.title}>Bloqueador de Apps:</Text>
        <TouchableOpacity style={styles.lockBox} onPress={alternarBloqueio}>
          <Image
            source={bloqueado
              ? require('../assets/cadeadoFechado.png')
              : require('../assets/cadeadoAberto.png')}
            style={styles.lockIcon}
          />
          <Text style={styles.lockText}>{bloqueado ? 'Ativado' : 'Desativado'}</Text>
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
    marginTop: 30,
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  card: {
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  cardBloqueio: {
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 10,
  },
  lockBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lockIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  lockText: {
    color: '#FFF',
    fontSize: 16,
    marginLeft: 10,
  },
});
