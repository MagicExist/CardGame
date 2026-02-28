import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import PlayingCard from './src/app/shared/ui/PlayingCard/PlayingCard';
import CardTableView from './src/app/features/CardTable/view/CardTableView';

export default function App() {
  return (
    <View style={styles.container}>
      <CardTableView/>
      <StatusBar style="auto" />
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
});
