import { View, Text, Image } from 'react-native'
import React from 'react'
import { useAuth } from '@/store/authStore';

const ProfileHeader = () => {

    const {token , user} = useAuth();

    if(!user) return null;

  return (
    <View className="flex flex-row gap-3 justify-start items-center w-[85%] mx-auto py-6 px-6 mt-10 bg-white rounded-lg shadow-lg shadow-green-600">
      <Image className="w-12 h-12" source={{uri : user.profileImage.replace("/svg","/png")}}/>
      <View>
        <Text className="font-semibold text-xl text-green-700">{user.username}</Text>
        <Text className="text-sm text-green-600 opacity-80">{user.email}</Text>
        <Text className="text-sm text-green-600 opacity-80">{user.id}</Text>
      </View>
    </View>
  )
}

export default ProfileHeader