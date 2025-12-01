import {ActivityIndicator, Text, TouchableOpacity } from 'react-native'
import React from 'react'

export default function CustomButton({title,isLoading,handlePress,action,Styles}) {
  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.7} className={`bg-green-500 mx-auto justify-center min-h-[40px] px-2 mt-7 rounded-lg ${Styles}`} disabled={isLoading}>
      {
        isLoading ? (
          <ActivityIndicator color={"#EBEBEB"}/>
        ) : (
          <Text className={`text-center ${action == "submit" ? "font-medium text-base" : null}`}>{title}</Text>
        )
      }
    </TouchableOpacity>
  )
}