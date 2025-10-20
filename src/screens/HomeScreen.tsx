import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { getUsers } from '../services/firestoreService';
import CustomButton from '../components/CustomButton';
import Toast from 'react-native-toast-message';

export default function HomeScreen({ navigation }: any) {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (e:any) {
      Toast.show({ type: 'error', text1: 'Erro ao carregar usuários' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      load();
    });
    load();
    return unsubscribe;
  }, [navigation]);

  const renderItem = ({ item }: any) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('EditUser', { user: item })}>
      <Text style={styles.name}>{item.nome}</Text>
      <Text>{item.email}</Text>
      <Text>{item.cidade} • {item.idade}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{flex:1, padding:16}}>
      <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
        <Text style={{fontSize:20, fontWeight:'700'}}>Usuários</Text>
        <CustomButton title="Adicionar" onPress={() => navigation.navigate('AddUser')} style={{paddingHorizontal:12}} />
      </View>

      {loading ? <ActivityIndicator style={{marginTop:20}}/> :
        <FlatList data={users} keyExtractor={i => i.id} renderItem={renderItem} contentContainerStyle={{paddingTop:12}} />
      }
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding:12, borderRadius:8, borderWidth:1, borderColor:'#eee', marginVertical:8 },
  name: { fontWeight:'700', fontSize:16 }
});
