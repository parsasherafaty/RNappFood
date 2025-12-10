import { images, offers } from "@/constans";
import {
  FlatList,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import cn from "clsx";
import CartButton from "@/components/CartButton";


const home = () => {

  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList
        data={offers}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => {
          const isEven: boolean = index % 2 === 0;
          return (
            <View>
              <Pressable
                android_ripple={{ color: "#ffff22" }}
                className={cn(
                  "offer-card",
                  isEven ? "flex-row-reverse" : "flex-row"
                )}
                style={{ backgroundColor: item?.color }}
              >
                {({ pressed }) => (
                  <>
                    <View className="h-full w-1/2">
                      <Image
                        source={item?.image}
                        className={`size-full`}
                        resizeMode="contain"
                      />
                    </View>
                    <View
                      className={cn(
                        "offer-card__info",
                        isEven ? "pl-8" : "pr-8"
                      )}
                    >
                      <Text className="h1-bold text-white leading-tight">
                        {item?.title}
                      </Text>
                      <Image
                        className="size-10"
                        resizeMode="contain"
                        style={{ tintColor: "#fff" }}
                        source={images?.arrowRight}
                      />
                    </View>
                  </>
                )}
              </Pressable>
            </View>
          );
        }}
        ListHeaderComponent={() => (
          <View className="flex justify-between items-center flex-row w-full my-5 px-5">
            <View className="flex justify-start">
              <Text className="font-semibold text-primary">DELIVER TO</Text>
              <TouchableOpacity className="flex justify-center items-center flex-row gap-x-1 mt-0.5">
                <Text className="font-bold text-dark-100">Crotia</Text>
                <Image
                  source={images.arrowDown}
                  className="size-3"
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
            <CartButton/>
          </View>
        )}
        contentContainerClassName="pb-10 px-5"
      />
    </SafeAreaView>
  )
}

export default home