import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import axios from 'axios';

export default function App() {      // Must be default export
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/alerts')
      .then(res => setAlerts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛡️ Shield 360 Alerts</Text>
      <FlatList
        data={alerts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Text style={styles.alert}>{item.message || JSON.stringify(item)}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding: 20, backgroundColor: '#0f172a' },
  title: { fontSize: 24, color:'#38bdf8', fontWeight:'bold', marginBottom: 20 },
  alert: { color:'#f1f5f9', padding:10, borderBottomColor:'#334155', borderBottomWidth:1 }
});
