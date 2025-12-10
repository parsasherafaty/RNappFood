import { View, Text, Alert, TouchableOpacity, TextInput } from "react-native";
import React, { useState } from "react";
import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";
import { Link, useRouter } from "expo-router";
import Constants from "expo-constants";
import { useSignUp } from "@clerk/clerk-expo";

const BACKEND_URL = Constants.expoConfig?.extra?.BACKEND_URL;

const SignUp = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: ""});
  const { isLoaded, signUp, setActive } = useSignUp();
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");
  const router = useRouter();

  const onSignUpPress = async () => {
    if (!isLoaded || !signUp) return;
    if (!form.email || !form.password || !form.name) {
      return Alert.alert(
        "Error",
        "Please enter a valid email address & password"
      );
    }
    setIsSubmitting(true);
    try {
      await signUp!.create({
        emailAddress: form.email,
        password: form.password,
      });
      await signUp!.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded) return;

    try {
      // Use the code the user provided to attempt verification
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      // If verification was completed, set the session to active
      // and redirect the user
      if (signUpAttempt.status === "complete") {
        const response  = await fetch(`${BACKEND_URL}/api/auth/register` , {
          method : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body : JSON.stringify(form)
        })
        const data = await response.json();
        if(response.ok){
          await setActive({ session: signUpAttempt.createdSessionId });
          router.replace("/(tabs)/profile");
        }else{
          Alert.alert("registeration wasn't successfull");
          console.log(data.message)
        }
      } else {
        // If the status is not complete, check why. User may need to
        // complete further steps.
        router.replace("/(auth)/sign-up")
        console.error(JSON.stringify(signUpAttempt, null, 2));
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(err);
    }
  };

  if (pendingVerification) {
    return (
      <>
        <Text>Verify your email</Text>
        <TextInput
          value={code}
          placeholder="Enter your verification code"
          onChangeText={(code) => setCode(code)}
        />
        <TouchableOpacity onPress={onVerifyPress}>
          <Text>Verify</Text>
        </TouchableOpacity>
      </>
    );
  }

  return (
    <View className="gap-7 bg-white rounded-lg p-5 mt-5 h-full">
      <CustomInput
        placeholder="Enter your full name"
        value={form.name}
        onChangeText={(text) => setForm((prev) => ({ ...prev, name: text }))}
        label="Full name"
      />
      <CustomInput
        placeholder="Enter your email"
        value={form.email}
        onChangeText={(text) =>
          setForm((prev) => ({ ...prev, email: text }))
        }
        label="Email"
        keyboardType="email-address"
      />
      <CustomInput
        placeholder="Enter your password"
        value={form.password}
        onChangeText={(pass) => setForm((prev) => ({ ...prev, password: pass }))}
        label="Password"
        secureTextEntry={true}
      />

      <CustomButton
        title="Sign Up"
        isLoading={isSubmitting}
        onPress={onSignUpPress}
      />
      <View className="flex justify-center flex-row gap-2 ">
        <Text className="text-base text-gray-100">have an account?</Text>
        <Link href={"/sign-in"} className="text-base font-bold text-pimary">
          Sign in
        </Link>
      </View>
    </View>
  );
};

export default SignUp;
