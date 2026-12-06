
import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, SafeAreaView, TouchableOpacity, Modal, FlatList, Alert, Pressable, ActivityIndicator } from 'react-native';
import { Button } from 'react-native-elements';
import { useSelector } from 'react-redux';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useDispatch } from 'react-redux';
import { authFetch } from '../../../firebase/authFetch';
import { handleReport } from '../../components/report'
import { Ionicons } from '@expo/vector-icons';




const ScreenWidth = Dimensions.get('window').width;
const Width = Math.round(ScreenWidth * 1);
const ScreenHeight = Dimensions.get("window").height;
const Height = Math.round(ScreenHeight * 0.35);



const EmptyObject = {};
const EmptyArray = [];



const Pro = (prop) => {
  const { navigation, route } = prop;
  // PARAMS SECTION
  const routy = useRoute();
  console.log('routeObject', routy)


  // Dispatch;
  const dispatch = useDispatch();
  // USE STATE HOOK SECTION
  const [modal, setModal] = useState(false);
  const [date, setDate] = useState(new Date());
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [media, setMedia] = useState([])
  const [isOwner, setIsOwner] = useState(!route.params?.userId);
  const [profile, setProfile] = useState(null);
  const [ loading, setLoading] = useState(false) 


  // USESELECTOR SECTION

  // const infoSelected = useSelector(state => state.info.infoPro || EmptyObject);

  const uid = useSelector(state => state.auth.user.uid)
  // VIDEO CONTROLLER INSTENCE SECTION
  // replace profileId  

  const viewedUserId = route.params?.userId;
  const ownProfile = !viewedUserId;



  // useMemo let's you catch  a result of expensive calculation between rerender   in other term it memoizes  function  result
  //  and newSet() method return an array  whit  unique element  it discards deplucation 
  const videoSet = useMemo(() => {
    const videoUris = media
      .filter(item => item === 'video')
      .map(item => item.url)
    return new Set(videoUris)

  }, [media])





  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setDate(currentDate);
    setShowpicker(false);
    console.log(selectedDate)
  };


  const deleteMedia = async (item) => {
    const type = item.type ?? (item.video ? 'video' : 'photo');
    const id = item.id ?? item._id;
    console.log('Deleting:', type, id);
    try {
      const res = await authFetch(`/upload/me/media/${type}/${id}`, { method: 'DELETE' });

      const data = await res.json();

      if (data.success) {
        console.log('Deleted:', data.message);
        // the filter prev take previous state  and filter to return a state without item deleted 
        setMedia(prev => prev.filter(m => (m.id ?? m._id) !== id)); // instant UI update
        CloseModal();
      } else {
        console.log('Delete failed:', data.message);
      }
    } catch (e) {
      console.log('Delete error:', e);
    }
  };

  const handleDelete = (item) => {
    Alert.alert(
      'Delete this item?',
      'This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteMedia(item) }
      ]
    );
  };



  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        try {

          const path = viewedUserId ? `/profiles/${viewedUserId}` : '/profiles/me'
          const res = await authFetch(path);
          const data = await res.json();
          if (data.success && active) {
            setProfile(data.profile), setIsOwner(ownProfile || data.isOwner)
          } else {
            console.log('profile fetch failed:', res.status, data.message);
            setError(data.message || 'Could not load profile');
          }
        } catch (e) {

          console.log('server error:', e)
        }

      })();
      return () => { active = false; };

    }, [ownProfile, viewedUserId])
  )



  useFocusEffect(

    useCallback(() => {


      let active = true

      const path = viewedUserId ? `/profiles/${viewedUserId}/gallery` : '/profiles/me/gallery';

      const FetchGallery = async () => {

        try {
          console.log('gallery path:', path);
          const request = await authFetch(path)

          const data = await request.json();
          if (!request.ok) {
            return console.log('request  gallery faild', request.status, JSON.stringify(data))
          }


          if (active && data.success) {
            setMedia(data.gallery);
            setIsOwner(ownProfile || data.isOwner)

          };


        } catch (e) {
          console.log('data failed:', e)

        }


      }
      FetchGallery()
      return () => {
        active = false
      }
    }, [viewedUserId, ownProfile])

  );

  const mediaItems = media.map(item => ({
    id: item.id,
    uri: item.url,
    isVideo: item.type === 'video',
    isImage: item.type == 'video' ? null : item.url,
    video: item.type == 'video' ? item.url : null,
    thumbnail: item.thumbnail || null,
  }));



  const renderItem = ({ item }) => {
    // Determine the URI to display
    //  const displayUri = item.video ? item.videoThumbnail : item.profileMeta;
    const isVideo = item.isVideo;
    const displayUri = isVideo
      ? item.thumbnail ?? null
      : item.uri;

    return (
      <View className="w-1/3 aspect-square p-0.5">
        <TouchableOpacity onPress={() => OpenModal(item)} className="flex-1 border border-gray-100 rounded-lg overflow-hidden">
          {displayUri && (
            <Image
              source={{ uri: displayUri }}
              className="w-full h-full"
            />
          )}
        </TouchableOpacity>
      </View>
    );
  };



  // Modal section

  const OpenModal = (item) => {
    setModalVisible(true);
    setSelectedMedia(item);

  };

  const CloseModal = () => {
    setModalVisible(false);
    setSelectedMedia(null);
  };


  const openModal = () => {
    setModal(true);
  };

  const closeModal = () => {
    setModal(false);
  };

  const trainer = (itemValue) => {
    Setrainees(itemValue);
    console.log(itemValue)
  }

  const Spot = (itemValue) => {
    Setlocation(itemValue)
    console.log(itemValue)
  }

  const Separator = () => {
    return (
      <View style={styles.separator} />
    )

  };


  // VideoPlayer Section 
  const player = useVideoPlayer(selectedMedia?.video, player => {
    player.loop = true;
    player.play();
  })

  // RETURN SECTION

  return (
    <SafeAreaView className='flex-1' bg-white>
      <View>

        <View className='px-1 items-center overflow-hidden rounded-2xl border border-gray-100'>
          <Image
            source={profile?.avatar?.uri ? { uri: profile?.avatar.uri } : require('../../assets/images/default.png')}
            className="w-full h-80 rounded-xl"
            resizeMode="cover"
          />
        </View>
        <View style={styles.info}>
          {isOwner ?
            (<TouchableOpacity
              onPress={() => {

                navigation.navigate("EditPro");

              }}
            >
              <Text className=' text-left  font-extrabold text-3xl'> EDITE PROFILE</Text>
            </TouchableOpacity>) : (
              <Pressable
                onPress={() =>
                  handleReport({ targetType: 'profile', targetId: viewedUserId, reportedUserId: viewedUserId })
                }
                hitSlop={10}
                className="flex-row items-center self-center mt-2"
              >
                <Ionicons name="flag-outline" size={16} color="#f87171" />
                <Text className="text-red-400 text-sm ml-1">Report profile</Text>
              </Pressable>
            )
          }
          <View className='gap-2'>
            <Text className='text-left text-xl fond-bold font-stretch-ultra-expanded'>{profile?.full_Name || 'NO FULL NAME'}</Text>
            <Text className='text-left text-xl fond-bold' >{profile?.certification || 'NO CERTIFICATION'}</Text>
            <Text className='text-left text-xl fond-bold'>{profile?.function || 'No FUNCTION'}</Text>
            <Text className='text-left text-xl fond-black'>{profile?.email || 'NO EMAIL'}</Text>
          </View>
        </View>
        <FlatList
          data={mediaItems}
          renderItem={renderItem}
          // keyExtractor={(item, index) => index.toString()}
          keyExtractor={(item) => String(item.id ?? item.uri)}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ justifyContent: 'flex-start', alignContent: "center", }}
        />
        {selectedMedia && (
          <Modal
            visible={modalVisible}
            transparent={true}
            onRequestClose={CloseModal}
            animationType="fade"
          >
            <View style={styles.modalContainer}>
              {selectedMedia.video ? (
                <VideoView
                  player={player}
                  allowsFullscreen={true}
                  style={styles.expandedMedia}


                />
              ) : (
                <Image
                  source={{ uri: selectedMedia.isImage }}
                  style={styles.modalMedia}
                />
              )}
              {isOwner ? (<TouchableOpacity
                onPress={handleDelete}
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-red-500"
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-white font-semibold">Delete</Text>
                )}
              </TouchableOpacity>
              ) : (
                <Pressable
                  onPress={() =>
                    handleReport({ targetType: 'profile', targetId: viewedUserId, reportedUserId: viewedUserId })
                  }
                  hitSlop={10}
                  className="flex-row items-center self-center mt-2"
                >
                  <Ionicons name="flag-outline" size={10} color="#f87171" />
                  <Text className="text-red-500 text-lg ml-2 mb-20">{selectedMedia?.video ? 'Report video' : 'Report image'}</Text>
                </Pressable>
              )}
              < TouchableOpacity onPress={CloseModal} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>CLOSE</Text>
              </TouchableOpacity>
            </View>
          </Modal>
        )}
      </View>
    </SafeAreaView >
  );
};

const styles = StyleSheet.create({


  image: {
    resizeMode: 'cover',
    width: Width,
    height: Height,
    borderRadius: 27,


  },

  deleteButton: {
    backgroundColor: 'rgba(220,0,0,0.85)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 100
  },
  deleteButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },



  container: {
    flex: 4,
    backgroundColor: '#f0f0f0',
    flexDirection: "row",
    alignItems: 'center'


  },
  box: {

    width: 215,
    height: 130,
    marginTop: -4,
    backgroundColor: 'white',
    position: 'absolute',
    right: -10,
    top: -115,
    borderRadius: 25,
    opacity: 0.40

  },
  button: {
    alignItems: 'center',
    margin: 5,
    marginTop: 5,
    fontSize: '60',
    fontWeight: '1000',
    padding: '40',
    borderRadius: 25,
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10

  },
  itemStyle: {
    fontSize: 18,
    color: 'black',
    fontWeight: 'bold',
    // height: 44,
    // Customize height of each item
  },
  Picker: {
    width: 200,
    height: 10,
    marginTop: -10

  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "white", // Semi-transparent overlay
  },
  separator: {
    height: 10,
    backgroundColor: '#cccccc',
    marginVertical: 100,
  },
  boxContainer: {
    flex: 1,
    margin: 1,
    width: 150,
    height: 150
  },

  media: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  row: {
    flex: 1,
    justifyContent: "space-between",
    marginBottom: 10,
  },
  video: {
    width: 100,
    height: 100,
  },
  expanded: {
    width: ScreenWidth / 3,
    height: ScreenWidth / 3,

  },
  collapsed: {
    width: 200,  // Example width
    height: 200, // Example height
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  modalMedia: {
    width: ScreenWidth,
    height: ScreenHeight,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 5,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
  },
  VideoModal: {
    width: ScreenWidth,
    height: ScreenHeight,
  },
  Edit: {
    color: "black",
    fontSize: 25,
    fontWeight: "bold",
    fontStyle: "italic",
    fontWeight: 'condensed'




  },
  expandedMedia: {
    width: ScreenWidth,
    height: ScreenHeight,
    borderRadius: 0,
  },

});





export default Pro;