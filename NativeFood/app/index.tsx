import { images} from "@/constans";
import { useAuth } from "@clerk/clerk-expo";
import {
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(()=>{
    if (!isLoaded) return;
    
    if (isLoaded && !isSignedIn) {
      router.replace("/(tabs)/home");
    } else {
      router.replace("/(tabs)/home");
    }
  },[isLoaded]);

  return (
    <SafeAreaView className="w-full h-screen">
      <Image className="h-screen" resizeMode="cover" source={images.poster} />
    </SafeAreaView>
  );
}
