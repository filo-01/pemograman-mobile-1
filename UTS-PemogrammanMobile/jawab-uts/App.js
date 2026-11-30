import { View, Text, Button, StyleSheet } from 'react-native';

export default function App() {
  const persegiPanjang = (panjang, lebar) => {
    return panjang * lebar;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.teks}>Hello Filothei</Text>

      <Text style={styles.judul}>
        Hitung Luas Persegi Panjang </Text>

      <Text style={styles.teks}>Panjang</Text>
      <Text style={styles.input}>Input Panjang</Text>

      <Text style={styles.teks}>Lebar</Text>
      <Text style={styles.input}>Input Lebar</Text>

      <Button title="Hitung Luas" />

      <Text style={styles.teks}> Luas Persegi Panjang: 10 m2 </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 50,
  },

  judul: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
  },

  teks: {
    fontSize: 16,
    color: '#111827',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginTop: 8,
  },
});