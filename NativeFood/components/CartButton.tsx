import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { images } from '@/constans'
import { router } from 'expo-router'
import { useCartStore } from '@/lib/store'

const CartButton = () => {
  const {getTotalItems} = useCartStore();
  let totalItems = getTotalItems();
  return (
    <TouchableOpacity className='cart-btn' onPress={()=>{router.push("/cart")}}>
        <Image source={images.bag} className='size-5' resizeMode='contain'/>
        {totalItems > 0 && (
            <View className='cart-badge'>
                <Text className='text-white font-semibold'>{totalItems}</Text>
            </View>
        )}
    </TouchableOpacity>
  )
}

export default CartButton