import { View, Text, FlatList, TouchableOpacity, Platform } from 'react-native'
import React, { useState } from 'react'
import { Category } from '@/type'
import { router, useLocalSearchParams } from 'expo-router'

const Filter = ({categories , setCategory} : {categories : Category[] , setCategory : (val : string)=> void}) => {
  const [active, setActive] = useState<string>("");
  

  const handlePress = async (id : string)=>{
    setActive(id);
    setCategory(id);
  }

  const filterData : Category[] = categories ? [{_id : "all" , name : "All" , description : "none"} , ...categories] : [{_id : "all" , name : "All" , description : "none"}]
  return (
    <FlatList contentContainerClassName='gap-x-2 pb-3 px-3' showsHorizontalScrollIndicator={false} data={filterData} keyExtractor={(item)=>item.name} horizontal renderItem={({item})=>(
      <TouchableOpacity onPress={()=>handlePress(item._id)} style={Platform.OS === "android" ? {elevation : 5 , shadowColor : "#878787"} : {}} key={item._id} className={`${active === item._id ? "bg-amber-500" : "bg-white"} filter shadow-black shadow-2xl`}>
        <Text className={`${active === item._id ? "text-white" : "text-gray-200"} body-medium`}>{item.name}</Text>
      </TouchableOpacity>
    )}/>
  )
}

export default Filter