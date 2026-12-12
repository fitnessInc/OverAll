
import { StyleSheet, Text, View, ImageBackground } from 'react-native';

import Navigation from './src/navigation/navigation';
import 'react-native-gesture-handler';
import image from './assets/images/soccer.jpg';
import 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import  store  from './redux/store'
import { Provider } from 'react-redux';
import './global.css'





export default function App() {
  return (
    <>

      <Provider store={store}>
        <SafeAreaProvider>
          <StatusBar style="dark" />
          <ImageBackground
            source={image}
            style={{flex:1}} 
          >
            <Navigation />
          </ ImageBackground>
        </SafeAreaProvider>
      </Provider>

    </>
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
