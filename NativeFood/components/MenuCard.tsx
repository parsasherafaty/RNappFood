import { View, Text, TouchableOpacity, Image, Platform } from 'react-native'
import React from 'react'
import { Product, useCartStore } from '@/lib/store'

const MenuCard = ({item : {_id , name , price , image_url}} : {item : Product}) => {
  const {addItem} = useCartStore()
  return (
    <TouchableOpacity className='menu-card' style={Platform.OS === "android" ? {elevation : 10 , shadowColor : "#878787"} : {}}>
       <Image source={{uri : image_url}} className='size-32 rounded' resizeMode='contain'/>
       <Text className='text-center base-bold text-dark-100 my-2' numberOfLines={1}>{name}</Text>
       <Text className='text-gray-200 mb-4'>Form ${price.toString()}</Text>
       <TouchableOpacity onPress={()=>addItem({id : _id , name , price , image_url})}>
          <Text className='paragraph-bold text-primary'>Add to cart +</Text>
       </TouchableOpacity>
    </TouchableOpacity>
  )
}

export default MenuCard