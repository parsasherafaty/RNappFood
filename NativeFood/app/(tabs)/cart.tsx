import { View, Text, FlatList } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCartStore } from "@/lib/store";
import CustomHeader from "@/components/CustomHeader";
import { PaymentInfoStripeProps } from "@/type";
import CustomButton from "@/components/CustomButton";
import CartItem from "@/components/CartItem"

const PaymentInfoStripe = ({ label,  value,  labelStyle,  valueStyle, }: PaymentInfoStripeProps) => (
    <View className="flex-between flex-row my-1">
        <Text className={`paragraph-medium text-gray-200 ${labelStyle}`}>
            {label}
        </Text>
        <Text className={`paragraph-bold text-dark-100 ${valueStyle}`}>
            {value}
        </Text>
    </View>
);

const Cart = () => {
  const { items, getTotalItems, getTotalPrice } = useCartStore();
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();
  return (
    <SafeAreaView className="bg-white h-full">
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerClassName="pb-28 px-5 pt-5"
        ListEmptyComponent={() => <Text>Cart empty!</Text>}
        ListHeaderComponent={() => <CustomHeader title="Your cart" />}
        renderItem={({ item }) => <CartItem item={item}/>}
        ListFooterComponent={() =>
          totalItems > 0 && (
            <View className="gap-5">
              <View className="mt-6 border border-gray-200 p-5 rounded-2xl">
                <Text className="h3-bold text-dark-100 mb-5">
                  Payment summary
                </Text>

                <PaymentInfoStripe label={`Total Items(${totalItems})`} value={`$${totalPrice.toFixed(2)}`}/>
                <PaymentInfoStripe label={`Delivery Fee`} value={`$5.0`}/>
                <PaymentInfoStripe label={`Discount`} value={`- $0.80`} valueStyle="!text-success"/>
                <View className="border-t border-gray-300 my-2"/>
                <PaymentInfoStripe label={`Total`} value={`$${(totalPrice + 5 - 0.80).toFixed(2)}`} labelStyle="base-bold !text-dark-100" valueStyle="base-bold !text-dark-100 !text-right"/>
              </View>
              <CustomButton title="Order Now"/>
            </View>
          )
        }
      />
    </SafeAreaView>
  );
};

export default Cart;
