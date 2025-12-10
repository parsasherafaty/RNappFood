import { View, Text , KeyboardAvoidingView, Platform, ScrollView, Dimensions, ImageBackground, Image } from 'react-native'
import React from 'react'
import { Slot } from 'expo-router'
import { images } from '@/constans'
import { SafeAreaView } from 'react-native-safe-area-context'

const _layout = () => {
  return (
    <SafeAreaView className="h-full bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
      >
        <ScrollView
          className="bg-white h-full"
          showsVerticalScrollIndicator={false}
        >
          <View
            className="w-full relative"
            style={{ height: Dimensions.get('screen').height / 2.6 }}
          >
            <ImageBackground
              source={images.loginGraphic}
              className="size-full rounded-b-lg"
              resizeMode="stretch"
            />
            <Image
              source={images.logo}
              className="self-center size-44 absolute -bottom-16 z-10"
            />
          </View>

          <Slot />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default _layout