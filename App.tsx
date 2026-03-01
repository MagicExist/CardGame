import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CardTableView from './src/app/features/CardTable/view/CardTableView';

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <CardTableView />
        <StatusBar style="auto" />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});