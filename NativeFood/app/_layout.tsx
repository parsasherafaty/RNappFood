import { SplashScreen, Stack } from "expo-router";
import "./global.css"
import {useFonts} from "expo-font"
import { useEffect } from "react";
import { ClerkProvider} from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    "QuickSand-Bold": require('../assets/fonts/Quicksand-Bold.ttf'),
    "QuickSand-Medium": require('../assets/fonts/Quicksand-Medium.ttf'),
    "QuickSand-Regular": require('../assets/fonts/Quicksand-Regular.ttf'),
    "QuickSand-SemiBold": require('../assets/fonts/Quicksand-SemiBold.ttf'),
    "QuickSand-Light": require('../assets/fonts/Quicksand-Light.ttf'),
  });

  useEffect(()=>{
    if(error) throw error 
    if(fontsLoaded){
      SplashScreen.hideAsync()
    }
  },[fontsLoaded , error])


  return (
    <ClerkProvider tokenCache={tokenCache}>
      <Stack screenOptions={{headerShown : false}}/>
    </ClerkProvider>
  );
}
