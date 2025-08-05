import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import AddTodo from './components/AddTodo';
import Todos from './components/Todos';
import { Provider } from 'react-redux';
import { store } from './app/store';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <Provider store={store}>
      <View style={{ flex: 1, padding: 20 }}>
        <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 10 }}>
          LEARN ABOUT REACT NATIVE REDUX
        </Text>
        <AddTodo />
        <Todos />
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({});

export default App;
