import { View, Text, ScrollView, Image, StyleSheet,useWindowDimensions, TouchableOpacity , ImageBackground} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import Calisthenics from "../../assets/images/calisImg.jpg"
import { Tile } from '@rneui/themed';
import gym from '../../assets/images/gym.jpg';
import nutrition from '../../assets/images/nutrution.jpg';
import Profiles from './Profiles';
import { useRoute } from '@react-navigation/native';

const ImageTile = ({ source, onPress }) => {
  const { width } = useWindowDimensions();
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} disabled={!onPress}>
      <ImageBackground
        source={source}
        style={{ width: width - 32, height: 200 }}
        imageStyle={{ borderRadius: 12 }}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
};


const HomeScreen = ({ navigation }) => {
  const route = useRoute();
  console.log('route object', route)



  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff00' }} edges={['top']}>
    <ScrollView style={{ paddingVertical: 10 }}>
      <View style={{ alignItems: 'center' }}>
       
        <ImageTile
          source={Calisthenics}
          onPress={() => navigation.navigate('ProfilesTab', { screen: 'Profiles' })}
        />
         <View style={styles.space} /> 
        <ImageTile
          source={gym}
        />
        {/* Add margin to create space between tiles */}
        <View style={styles.space} />
        <ImageTile
          source={nutrition}
        />
        <View style={styles.space} />
        <ImageTile
          imageSrc={nutrition}
        
        />
      </View>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  space: {
    marginVertical: 20,
  },
});







export default HomeScreen