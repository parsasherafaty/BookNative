import {Text,View,Image,TextInput,ScrollView,TouchableOpacity, KeyboardAvoidingView, Alert} from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "../../components/CustomButton";
import { useAuth } from "../../store/authStore";
import {Link , useRouter} from "expo-router";

export default function SignUp() {

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassowrd, setShowPassword] = useState(false);
  const {user , token , isLoading , register} = useAuth();
  const router = useRouter();

  const handleSignUp = async () => {
    const result = await register(username,email,password);
    if(!result.success){
      Alert.alert("Error" , result.error);
    }else{
      Alert.alert("Successfully" , "User created");
      router.replace("/Home");
    }
  };

  return (
    <ScrollView className="h-[100vh] bg-green-50">
      <SafeAreaView>
        <KeyboardAvoidingView className="h-full">
          <View className="w-[85%] h-auto mx-auto py-6 top-[23%] rounded-lg bg-[#FFFFF2] shadow-xl shadow-green-400">
            <View className="flex flex-row w-full gap-3 justify-center items-center pb-3">
            <Text className="font-bold text-2xl text-green-700">BookWorld</Text>
            <Image className="w-16 h-16" source={require("../../assets/images/Woman-reading.png")}/>
            </View>
            <Text className="text-center text-green-500">share your favorite reads</Text>

            <View className="w-full relative">
              <Text className="font-medium ml-10 mt-6 text-gray-600 text-md">
                Username
              </Text>
              <View className="absolute left-11 top-[65%]">
                <AntDesign name="user" size={20} color="#26BF00" />
              </View>
              <TextInput
                className="w-[80%] outline-nene bg-transparent border border-green-200 h-[45px] text-gray-600 mt-3 mx-auto rounded-xl pl-10"
                placeholderTextColor={"#9ca3af"}
                placeholder="Enter your name"
                value={username}
                onChangeText={(e)=>setUsername(e)}
              />
            </View>

            <View className="w-full relative">
              <Text className="font-medium ml-10 mt-6 text-gray-600 text-md">
                Email
              </Text>
              <View className="absolute left-11 top-[65%]">
                <AntDesign name="mail" size={20} color="#26BF00" />
              </View>
              <TextInput
                className="w-[80%] outline-nene bg-transparent border border-green-200 h-[45px] text-gray-600 mt-3 mx-auto rounded-xl pl-10"
                placeholderTextColor={"#9ca3af"}
                placeholder="Enter your Email"
                value={email}
                onChangeText={(e)=>setEmail(e)}
              />
            </View>

            <View className="w-full relative">
              <Text className="font-medium ml-10 mt-6 text-gray-600 text-md">
                Password
              </Text>
              <View className="absolute left-11 top-[65%]">
              <AntDesign name="lock" size={20} color="#26BF00" />
              </View> 
              <TextInput
                className="w-[80%] outline-nene bg-transparent border border-green-200 h-[45px] text-gray-600 mt-3 mx-auto rounded-xl pl-10"
                placeholderTextColor={"#9ca3af"}
                placeholder="Enter your Password"
                keyboardType="numeric"
                value={password}
                onChangeText={(e)=>setPassword(e)}
                secureTextEntry={!showPassowrd}
              />
              <TouchableOpacity activeOpacity={0.4} onPress={()=>setShowPassword(!showPassowrd)} className="absolute w-12 h-10 right-11 top-[65%]">
                <View className="mx-auto">
                  <Entypo name="eye-with-line" size={20} color="#26BF00" />
                </View>
              </TouchableOpacity>
            </View>

            <CustomButton title="SignUp" isLoading={isLoading} handlePress={handleSignUp} action="submit" Styles="w-[70%]"/>
            <View className="flex flex-row justify-center items-center mt-3 gap-2">
            <Text>already have an account?</Text>
            <Link href="/Login" className="text-green-500">Login</Link>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ScrollView>
  )
}
