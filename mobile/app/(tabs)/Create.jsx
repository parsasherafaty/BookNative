import { View, Text, ScrollView, TextInput, TouchableOpacity , Image, Platform, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import {useRouter} from "expo-router"
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import CustomButton from '../../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useAuth} from "../../store/authStore"
import {API_URL} from "@/constants/local"
 

const Create = () => {

  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [rating, setRating] = useState(3);
  const [image, setImage] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  // const {token} = useAuth();

  const pickImage = async ()=>{
    try {
      if(Platform.OS !== "web"){
        const {status} = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if(status !== "granted"){
          Alert.alert("Permission denied");
          return;
        }
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes :  "images",  // ["images" , "videos"]
        allowsEditing : true,
        aspect : [4,3],
        quality : 0.5,
        base64 : true
      });
      if(!result.canceled){
        setImage(result.assets[0].uri); 
        if(result.assets[0].base64){
          setImageBase64(result.assets[0].base64);
        }else{
          // convert to base64
          const base64 = await FileSystem.readAsStringAsync(result.assets[0].uri , {
            encoding : FileSystem.EncodingType.Base64
          })
          setImageBase64(base64);
        }
      }
    } catch (error) {
      console.log(error);
      Alert.alert(error.message);
    }
  }

  const handleSubmit = async ()=>{
    if(!title || !caption){
      Alert.alert("Error" , "please fill in all fields");
      return;
    }
    try {
      setLoading(true);
      
      const uriParts = image?.split(".");
      const fileType = uriParts?.[uriParts.length - 1];
      const imageType = fileType ? `image/${fileType.toLowerCase()}` : "image/jpeg";
      const imageDataUrl = `data:${imageType};base64,${imageBase64}`;

      const token = await AsyncStorage.getItem("token");
      const response = await fetch(`${API_URL}/api/books` , {
        method : "POST",
        headers : {
          token: token,
          "Content-Type" : "application/json"
        },
        body : JSON.stringify({title,caption,rating : rating.toString(),image : imageDataUrl ? imageDataUrl : ""})
      });

      

      const data = await response.json();
      if(!response.ok){
        throw new Error(data.message || "Something went wrong");
      }

      Alert.alert("Success" , "your book recommendation has been posted!");
      setTitle("");
      setCaption("");
      setRating(3);
      setImage(null);
      setImageBase64(null);

      router.push("/Home")

    } catch (error) {
      console.log(error);
      Alert.alert("Error" , error.message)
    }finally{
      setLoading(false);
    }
  }

  const renderRatingPicker = ()=>{
    const stars = [];
    for(let i = 1 ; i <= 5 ; i++){
      stars.push(
        <TouchableOpacity key={i} onPress={()=>setRating(i)}>
          <Ionicons name={i <= rating ? "star" : "star-outline"} size={28} color={i <= rating ? "#FFD500" : "gray"} />
        </TouchableOpacity>
      )
    }
    return <View className="flex flex-row justify-center items-center gap-3 mt-3 py-2 border border-gray-200 rounded-lg">{stars}</View>
  }


  return (
    <>
    <SafeAreaView className="h-full bg-green-50">
    <ScrollView>
        <View className="bg-white py-4 pb-8 my-7 mx-auto w-[88%] h-auto rounded shadow-lg shadow-slate-400">
            <View className="w-full mt-4 px-6">
              <Text className="text-center text-green-800 font-bold text-2xl">Add Book Recommendation</Text>
              <Text className="text-center text-sm text-green-600 mt-2">Share your favorite reads with others</Text>
            </View>

            <View className="w-full mt-7 px-6 relative">
              <Text className="text-green-700 font-medium">Book Title</Text>
              <View className="absolute mt-[37px] ml-9">
                <Ionicons name="book-outline" size={20} color="green" />
              </View>
              <TextInput className="w-full border border-slate-200 mx-auto rounded-lg mt-2 pl-10" value={title} placeholder='Enter book title' placeholderTextColor="#9ca3af" onChangeText={(e)=>setTitle(e)}/>
            </View>

            <View className="w-full mt-7 px-6 relative">
              <Text className="text-green-700 font-medium">Your Rating</Text>
              {renderRatingPicker()}
            </View>

            <View className="w-full mt-7 px-6 relative">
              <Text className="text-green-700 font-medium">Book Image</Text>
              <TouchableOpacity onPress={pickImage}>
                {image ? (
                  <Image source={{uri : image}} className="w-32 h-28"/> // uri important!
                ) : (
                  <View className="w-full flex flex-col justify-center items-center gap-3 py-9 mt-3 border border-slate-200 mx-auto rounded-lg">
                    <Ionicons name='image-outline' size={40} color="gray"/>
                    <Text>Tap to select an image</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>

            <View className="w-full mt-7 px-6 relative">
              <Text className="text-green-700 font-medium">Caption</Text>
              <TextInput className="w-full text-start min-h-[20px] h-auto border border-slate-200 mx-auto rounded-lg mt-2 pl-3 pr-3 pb-11" multiline value={caption} placeholder='Enter book title' placeholderTextColor="#9ca3af" onChangeText={(e)=>setCaption(e)}/>
            </View>

            <CustomButton title="Share" Styles="w-[70%]" handlePress={handleSubmit} action="submit" isLoading={loading}/>
        </View>
    </ScrollView>
    </SafeAreaView>
    </>
  )
}

export default Create