import { View, Text, TouchableOpacity , Image } from 'react-native'
import {Link , Redirect , useRouter} from "expo-router"
import { useAuth } from '../store/authStore'
import { useEffect } from 'react';
import CustomButtom from "../components/CustomButton.jsx"

const App = () => {

  const {user , token , checkAuth , logout} = useAuth();
  const router = useRouter();

  const handleNavigate = ()=>{
    if(!user , !token){
      router.replace("/Sign-up");
    }else{
      router.replace("/Home");
    }
  }

  return (
    <View className="h-full flex justify-center items-center bg-green-50">
      <View className="pb-14">
      <Image className="w-64 h-64" source={require("./../assets/images/splash-icon.png")}/>
      {
        !user && !token ? (
          <CustomButtom title="lets start" handlePress={handleNavigate} Styles="w-32 py-3"/>
        ) :(
          <CustomButtom title="good to see you back , let's start" handlePress={handleNavigate} Styles="w-64 py-3"/>
        )
      }
      </View>
    </View>
  )
}

export default App