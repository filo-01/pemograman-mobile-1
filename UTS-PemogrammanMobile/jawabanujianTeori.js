import { View, Text } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Hello World!</Text>
    </View>
  );
}

//fungsi biasa
function tambah(a, b) {
  return a + b;
}

//fungsi arrow
const tambah = (a, b) => a + b;