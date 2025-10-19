import { images } from "@/constants";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const CartButton = (): React.ReactElement => {
  const totalItems = 10;

  return (
    <TouchableOpacity
      className="relative w-9 h-9 items-center justify-center"
      onPress={() => {}}
    >
      {/* Ícone da cesta */}
      <Image source={images.bag} className="w-6 h-6" resizeMode="contain" />

      {/* Badge de quantidade */}
      {totalItems > 0 && (
        <View className="absolute -top-1 -right-1 bg-red-500 rounded-full w-4 h-4 items-center justify-center">
          <Text className="text-white text-[10px] font-bold">
            {totalItems}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default CartButton;
