import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}> LeafNote 🪴</Text>
      <Text>Hello world!</Text>
      <Text>Remember to water your fucking plants :)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    fontSize:32,
    fontWeight: "bold",
    color:"#30583D",
  }
});
