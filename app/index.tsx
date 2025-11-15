import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                // Makes the container fill the whole screen
    justifyContent: 'center', // Vertically centers content
    alignItems: 'center',      // Horizontally centers content
    backgroundColor: '#fff',   // White background
  },
  text: {
    fontSize: 32,           // Bigger text
    fontWeight: 'bold',     // Bold text
    color: '#333',          // Dark gray color
  },
});
