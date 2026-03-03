import { StyleSheet, Text, View, Pressable, ScrollView, TextInput } from 'react-native';
import Header from './src/components/Header'

export default function App() {

  return (
    <>
      <Header />
      <ScrollView>
        <View style={styles.container}>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 128,
    marginBottom: 48
  },
});
