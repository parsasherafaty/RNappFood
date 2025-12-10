import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import React from 'react'
import { CustomButtonProps } from '@/type'

const CustomButton = ({onPress , title="Click Me" , style , textStyle , leftIcon , isLoading=false}:CustomButtonProps) => {
  return (
    <TouchableOpacity className={`custom-btn ${style}`} onPress={onPress}>
      {leftIcon}
      <View className='flex juustify-center items-center flex-row'>
        {isLoading ? (
          <ActivityIndicator size={'small'} color={"white"}/>
        ) : (
          <Text className={`text-white-100 font-semibold ${textStyle}`}>{title}</Text>
        )}
      </View>
    </TouchableOpacity>
  )
}

export default CustomButton