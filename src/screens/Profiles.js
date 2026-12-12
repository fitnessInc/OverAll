
import React, { useCallback, useState, d } from "react";
import { ListItem, Avatar } from 'react-native-elements';
import { useSelector } from "react-redux";
import { useFocusEffect, useRoute } from "@react-navigation/native";
import { useDispatch } from 'react-redux';
import { updateInfoPro } from "../../redux/slices/infoSlice";
import { setProfileMeta } from "../../redux/slices/imageSlice";
// import { selectPro } from "../../redux/reselect"
import { authFetch } from "../../firebase/authFetch";
import { FlatList, StyleSheet, SafeAreaView, Text,View } from "react-native";




const Profiles = ({ navigation }) => {
  const dispatch = useDispatch()
  const route = useRoute();
  console.log("objectRoute", route)


  const [profileList, setProfileList] = useState([]);


  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const fetchProfiles = async () => {
        try {
          const res = await authFetch("/profiles")

          const data = await res.json();

          if (data.success && isActive) {
            setProfileList(data.profiles);

            data.profiles.forEach(profile => {
              dispatch(updateInfoPro({
                id: profile.user_id,
                newData: {
                  full_Name: profile.full_Name,
                  email: profile.email,
                  certification: profile.certification,
                  function: profile.function,
                }
              }));

              if (profile.avatar?.uri) {
                dispatch(setProfileMeta({
                  id: profile.user_id,
                  newImage: profile.avatar.uri   // ✅ fixed: correct key (newImage) and correct path (avatar.uri)
                }));
              }
            });
          }
        } catch (error) {
          console.log(`failed to fetch profiles: ${error}`);
        }
      };

      fetchProfiles();

      return () => {
        isActive = false;
      };
    }, [])
  );
  const renderItem = ({ item }) => (
    <ListItem
      bottomDivider
      onPress={() => navigation.navigate('ProfilesTab', {
        screen: 'Pro',
        params: {
          userId: item.user_id,
          profileData: item
        }

      })}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, gap: 16 }}>
        <Avatar
          source={item.avatar?.uri ? { uri: item.avatar.uri } : require('../assets/images/meal.png')}
          size="medium"
          icon={{ name: 'person', type: 'material', color: 'white' }}
          overlayContainerStyle={{ backgroundColor: 'black' }}
          rounded
        />

        <ListItem.Content>
          <ListItem.Title>
            <Text style={{ fontWeight: 'bold' }}>Name: </Text>
            {item.full_Name || '—'}
          </ListItem.Title>
          <ListItem.Subtitle>
            <Text style={{ fontWeight: 'bold' }}>Function: </Text>
            {item.function || '—'}
          </ListItem.Subtitle>
        </ListItem.Content>
      </View>



    </ListItem>
  );



  return (
    <SafeAreaView
      style={{ flex: 1, marginTop: 70 }}
    >
      <FlatList
        data={profileList}  // Single combined array
        keyExtractor={(item) => item.user_id}
        renderItem={renderItem}
      />
    </SafeAreaView >

  )

};



const styles = StyleSheet.create({
  avatar: {
    width: 30,
    height: 30,
  },
});

export default Profiles;











