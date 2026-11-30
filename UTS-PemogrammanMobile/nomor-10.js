import { StyleSheet, Text } from 'react-native';

export default function LabelStatus({ aktif }) {
  return (
    <Text style={[styles.teks, aktif && styles.aktif]}>
      {aktif ? 'Aktif' : 'Tidak aktif'}
    </Text>
  );
}

const styles = StyleSheet.create({
  teks: { fontSize: 16, color: '#111827' },
  aktif: { color: '#1d4ed8', fontWeight: 'bold' },
});