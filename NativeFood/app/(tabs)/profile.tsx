import { useClerk, useUser } from "@clerk/clerk-expo";
import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/Feather";

const ProfileItem = ({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) => (
  <View className="flex flex-row space-x-4 my-3">
    <Icon name={icon} size={20} color="#f59e0b" />
    <View className="flex-1">
      <Text className="text-gray-400 text-xs ml-1.5">{label}</Text>
      <Text className="text-gray-900 font-medium text-base ml-1">{value}</Text>
    </View>
  </View>
);

const ProfileScreen = () => {
  const [userInfoDb, setUserInfoDb] = useState<any>(null);
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();
  const router = useRouter();

  const logout = async () => {
    try {
      await signOut();
      router.replace("/(auth)/sign-in");
    } catch (error) {
      console.log(error);
    }
  };

  const user_information = {
    fullName: user?.firstName as string,
    email: user?.emailAddresses.toString(),
    phone: "+1 555 123 4567",
    addressHome: "123 Main Street, Springfield, IL 62704",
    addressWork: "221B Rose Street, Foodville, FL 12345",
    avatar: `https://api.dicebear.com/9.x/avataaars/png?seed=${user?.firstName}`,
  };

  const findUser = async () => {
    try {
      const email = user?.emailAddresses[0]?.emailAddress;
      const res = await fetch(
        `http://your_ip/api/auth/user-data?email=${email}`
      );
      const data = await res.json();
      setUserInfoDb(data.user);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (isLoaded && user) {
      findUser();
    }
  }, [isLoaded, user]);

  return (
    <SafeAreaView className="h-full">
      <ScrollView className="bg-white px-5 py-6 h-full">
        <View className="items-center mt-10">
          <View className="relative">
            <Image
              source={{ uri: user_information.avatar }}
              className="w-28 h-28 rounded-full"
            />
          </View>
        </View>

        <View className="rounded-2xl px-5 mt-10 space-y-6">
          <ProfileItem
            icon="user"
            label="Full Name"
            value={user_information.fullName || ""}
          />
          <ProfileItem
            icon="mail"
            label="Email"
            value={(user_information.email as string) || ""}
          />
          <ProfileItem
            icon="id"
            label="User clerk_id"
            value={user?.id as string}
          />
          <ProfileItem
            icon="lock"
            label="Mongo_Db password"
            value={userInfoDb?.password || ""}
          />
        </View>

        <TouchableOpacity onPress={logout} className="bg-red-100 border border-red-400 rounded-3xl mt-6 py-4 mb-10">
          <Text className="text-center text-red-800 text-lg font-semibold">
            Logout
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
