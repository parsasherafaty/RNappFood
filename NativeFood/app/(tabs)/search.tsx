import { View, Text, Button, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Product, useProductStore } from "@/lib/store";
import CartButton from "@/components/CartButton";
import MenuCard from "@/components/MenuCard";
import SearchBar from "@/components/SearchBar";
import Filter from "@/components/Filter";
import axios from "axios";

const Search = () => {
  const [filteredProducts, setfilteredProducts] = useState<Product[]>([]);
  const [Search, setSearch] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const {
    products,
    loading,
    error,
    fetchProducts,
    fetchCategories,
    categories,
  } = useProductStore();

  const applyFilter = () => {
    let productsCopy = products.slice();
    if (Search) {
      productsCopy = productsCopy.filter((item) =>
        item?.name?.toLowerCase().includes(Search.toLowerCase())
      );
    }
    setfilteredProducts(productsCopy);
  };

  const getByCategory = () => {
    let productsCopy = products.slice();
    if (selectedCategory !== "all") {
      productsCopy = productsCopy.filter(
        (item) => item.category === selectedCategory
      );
    }
    setfilteredProducts(productsCopy);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    getByCategory();
  }, [selectedCategory]);

  useEffect(() => {
    applyFilter();
  }, [products, Search]);

  return (
    <SafeAreaView className="bg-white h-full">
      <View className="my-5 gap-5">
            <View className="flex justify-between flex-row w-full px-6">
              <View className="flex justify-start">
                <Text className="text-primary font-semibold uppercase">
                  Search
                </Text>
                <View className="flex justify-start gap-x-1 mt-0.5">
                  <Text className="font-semibold text-black">
                    Find your favorite food
                  </Text>
                </View>
              </View>
              <CartButton />
            </View>
            <SearchBar searchValue={Search} searchFn={setSearch} />

            <Filter categories={categories} setCategory={setSelectedCategory} />
      </View>
      <FlatList
        data={filteredProducts}
        keyboardShouldPersistTaps="always"
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const isFirstRightColItem = index % 2 === 0;
          return (
            <View
              className={`flex-1 max-w-[48%] ${isFirstRightColItem ? "mt-0" : "mt-9"}`}
            >
              <MenuCard item={item} />
            </View>
          );
        }}
        keyExtractor={(item) => item._id}
        numColumns={2}
        columnWrapperClassName="gap-7"
        contentContainerClassName="gap-7 px-5 pb-32"
        ListEmptyComponent={() => !loading && <Text>No results</Text>}
      />
    </SafeAreaView>
  );
};

export default Search;
