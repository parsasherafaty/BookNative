import {
  Text,
  View,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert
} from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "../../components/CustomButton";
import { useAuth } from "../../store/authStore";
import {Link , useRouter} from "expo-router"

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassowrd, setShowPassword] = useState(false);
  const {isLoading , login} = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    const result = await login(email,password);
    if(!result.success){
      Alert.alert("Error" , result.error);
    }else{
      Alert.alert("Successfully" , "User logged in");
      router.replace("/Home");
    }
  };

  return (
    <ScrollView className="h-[100vh] bg-green-50">
      <SafeAreaView>
        <View className="h-full">
          <Image
            resizeMode="contain"
            className="w-64 h-64 mx-auto mt-[25%]"
            source={require("../../assets/images/logo.png")}
          />
          <View className="w-[85%] h-[310px] mx-auto rounded-lg bg-[#FFFFF2] shadow-xl shadow-green-400">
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

            <CustomButton title="Login" isLoading={isLoading} handlePress={handleLogin} action="submit" Styles="w-[70%]"/>
            <View className="flex flex-row justify-center items-center mt-3 gap-2">
            <Text>Don't have an account?</Text>
            <Link href="/Sign-up" className="text-green-500">Sign Up</Link>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}
