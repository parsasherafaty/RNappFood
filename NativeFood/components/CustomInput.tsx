import { View, Text, TextInput } from 'react-native'
import React, { useState } from 'react'
import { CustomInputProps } from '@/type'

const CustomInput = ({placeholder="" , value , onChangeText , label , secureTextEntry=false , keyboardType="default"} : CustomInputProps) => {
  const [isFocused, setIsFocused] = useState(false)
  return (
    <View className='w-full'>
      <Text className='label'>{label}</Text>
      <TextInput  autoCapitalize='none' onBlur={()=>setIsFocused(false)} className={`${isFocused ? "border-primary" : "border-gray-300"} input`} placeholder={placeholder} placeholderTextColor="#888" onFocus={()=>setIsFocused(true)} keyboardType={keyboardType} autoCorrect={true} value={value} onChangeText={onChangeText} secureTextEntry={secureTextEntry}/>
    </View>
  )
}

export default CustomInput