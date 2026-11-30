import { View, Text, StyleSheet, Button, Pressable } from 'react-native';

export default function App() {
  function handlePress(){
    return console.log("Azlan Ditekan");
  }

  return (
    <View style={style.container}>
      <Text style={style.tulisan}>
        Halo! Nama Saya Salsabila Thalia
      </Text>

      <Button title= "Azlan"
        color="pink" 
        onPress={handlePress}
      />

      <Pressable
        style={{
          backgroundColor: "green",
          padding: 20,
          marginTop: 20,
          borderRadius: 10
        }}
        onPress={handlePress}
      >
        <Text style={{
          color: "white",
          textAlign: "center",
          fontWeight: "bold",
        }}>
          Azlan Lagi
        </Text>
      </Pressable>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    backgroundColor: 'blue',
    padding: 20,
  },
  tulisan: {
    fontSize: 50,
    fontWeight: 'bold',
    color: 'white',
  },
});