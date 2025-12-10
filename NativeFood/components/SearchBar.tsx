import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { images } from '@/constans'

const SearchBar = ({searchFn , searchValue} : {searchFn : (val : string)=> void , searchValue : string}) => {
  return (
    <View className='searchbar w-[95%] mx-auto'>
      <TextInput value={searchValue} onChangeText={(text)=>searchFn(text)} className='flex-1 p-5' placeholder='search for pizzas, burgers ...'/>
        <View className='mr-5' pointerEvents="none">
          <Image source={images.search} className='size-6' resizeMode='contain' tintColor="#5D5F6D"/>
        </View>
    </View>
  )
}

export default SearchBar