import { View, Text, TouchableOpacity, Alert, FlatList, Image, RefreshControl } from 'react-native'
import React, { useEffect, useState } from 'react'
import {useRouter} from "expo-router"
import { API_URL } from '@/constants/local';
import { useAuth } from '@/store/authStore';
import ProfileHeader from '../../components/ProfileHeader';
import Loader from "../../components/Loader"
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

const Profile = () => {

  const [books, setBooks] = useState([]);
  const [Loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const {token , logout} = useAuth();
  const router = useRouter();

  const fetchBooks = async(pageNum=1 , refresh=false)=>{
    try {
      if(refresh){
        setRefreshing(true)
      }else if(pageNum===1){
        const response = await fetch(API_URL + `/api/books?page=${pageNum}&limit=5` , {
          method : "GET",
          headers : {
            token : token,
            "Content-Type" : "application/json"
          }
        })

        const data = await response.json();

        if(!response.ok){
          throw new Error(data.message || "Something went wrong");
        }

        setBooks(data.books);
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error" , error.message)
    }finally{
      if(refresh){
        setRefreshing(false);
      }else{
        setLoading(false);
      }
    }
  }

  const renderRatingStarts = (rating)=>{
    const stars = [];
    for(let i = 1 ; i <= 5 ; i++){
      stars.push(
        <Ionicons style={{marginRight : 2}}  name={i <= rating ? "star" : "star-outline"} size={16} color={i <= rating ? "#FFD500" : "gray"} />
      )
    }
    return stars;
  }

  const ApplyLogout = ()=>{
    logout()
    router.replace("/Sign-up")
  }

  const ConfirmLogout = ()=>{
    Alert.alert("Logout" , "Are you sure to logout?",[
      {text : "Cancel" , style : "cancel"},
      {text : "Continue" , style : "destructive" , onPress : ()=>ApplyLogout()}
    ])
  }

  const ApplyDelete = async (id)=>{
    try {
      const response = await fetch(API_URL + `/api/books/${id}` , {
        method : "DELETE",
        headers : {
          token : token,
          "Content-Type" : "application/json"
        }

      })
      const data = await response.json();

      if(!response.ok){
        throw new Error(data.message || "Something went wrong");
      }

      setBooks(books.filter((book)=>book._id !== id));

      Alert.alert("Success" , data.message);

    } catch (error) {
      console.log(error);
      Alert.alert("Error" , error.message);
    }
  }

  const ConfirmDelete = (id)=>{
    Alert.alert("Deleting a post" , "Are you sure to delete this post?",[
      {text : "Cancel" , style : "cancel"},
      {text : "Continue" , style : "destructive" , onPress : ()=>ApplyDelete(id)}
    ])
  }

  const renderRecommedation = ({item})=>(
    <View className="flex flex-row w-[84%] gap-2 px-4 py-3 items-center mt-4 rounded-lg bg-white mx-auto shadow-lg shadow-green-600">
      <View className="w-2/5 h-[106px]">
        <Image className="w-full h-full rounded" source={{uri : item.image}}/>
      </View>
      <View className="flex flex-col gap-2 px-2 w-2/5">
        <Text className="font-medium text-green-700 text-lg">{item.title}</Text>
        <Text>{renderRatingStarts(item.rating)}</Text>
        <Text className="text-wrap text-xs font-medium w-full">{item.caption}</Text>
        <Text></Text>
      </View>
      <View className="flex justify-center items-center">
        <TouchableOpacity className="ml-2" onPress={()=>ConfirmDelete(item._id)}>
          <Ionicons name='trash-outline' size={20} color="green"/>
        </TouchableOpacity>
      </View>
    </View>
  )

  const handleRefresh = async()=>{
    setRefreshing(true);
    await fetchBooks();
    setRefreshing(false);
  }

  useEffect(()=>{
    fetchBooks();
  },[])

  if(Loading && !refreshing) return <Loader/>;

  return (
    <SafeAreaView className="bg-green-50 h-full">
      <ProfileHeader/>
      <View className="w-full py-4 px-6">
        <TouchableOpacity onPress={ConfirmLogout} className="w-[84%] mx-auto flex flex-row gap-2 justify-center items-center bg-rose-600 py-[9px] rounded-lg">
          <Ionicons name='log-out-outline' color="white"/>
          <Text className="text-white font-medium">Logout</Text>
        </TouchableOpacity>
      </View>
      <View className="flex flex-row justify-between items-center px-4 py-2 w-full">
        <Text className="text-green-800 font-semibold text-lg">Your Recommendations</Text>
        <Text className="text-green-500 font-semibold text-md mt-1">{books.length} books</Text>
      </View>
      <FlatList data={books} renderItem={renderRecommedation} ListEmptyComponent={
        <View className='w-full h-auto flex flex-col gap-3 justify-center items-center mt-20'>
        <Ionicons name='book-outline' size={60} color="green"/>
        <Text className='text-green-700 font-medium text-xl'>No recommendation yet</Text>
        <TouchableOpacity onPress={()=>router.push("/create")}>
          <Text>Add tour first book</Text>
        </TouchableOpacity>
      </View>
      } showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={false} onRefresh={handleRefresh}/>} keyExtractor={(item) => item._id}/>
    </SafeAreaView>
  )
}

export default Profile