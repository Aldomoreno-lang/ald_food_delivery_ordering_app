import CartButton from "@/components/CartButton";
import { images, offers } from "@/constants";
import cn from 'clsx';
import { Fragment } from "react";
import { FlatList, Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
     <SafeAreaView className="flex-1 bg-white">
            
        <FlatList
          data={offers}
          renderItem={({ item, index }) => {
            const isEven: boolean = index % 2 == 0;
            
            return (
              <View>
                  <Pressable
                    className={cn("rounded-2xl flex-row overflow-hidden mb-4",
                    isEven ? "flex-row-reverse" : "flex-row")}
                    style={{ backgroundColor: item.color, height: 150 }} // altura fixa
                    android_ripple={{ color: "#fffff22" }}
                  >

                      {({ pressed }) => (
                        <Fragment >
                          <View className="w-1/2 h-full items-center justify-center">
                            <Image
                             // source={item.image}
                             // className="w-28 h-28"   // tamanho fixo dentro do card
                             // resizeMode="contain"
                             
                              source={item.image} 
                              className="w-32 h-32 max-w-[215px] max-h-[215px]" 
                              resizeMode="contain" 
                            />
                          </View>

                          <View className={cn("flex-1 justify-center p-5", isEven ? 'pb-10' : 'pr-10')}>
                            <Text className="text-white font-bold text-lg tracking-wide mb-4 ">
                              {item.title}
                            </Text>
                            <Image
                              source={images.arrowRight}
                              className="w-6 h-6"
                              resizeMode="contain"
                              tintColor="#ffffff"
                            />
                          </View>
                        </Fragment>
                      )}
                  </Pressable>
              </View>
            )
          }}
          contentContainerClassName="pb-10 px-5"
          ListHeaderComponent={() => (
            <View className="justify-between flex-row w-full my-5">
              <View className="items-start">
                <Text className="small-bold text-primary">DELIVER TO</Text>
                <TouchableOpacity className="flex-cente flex-row gap-x-1 mt-0.5">
                  <text className="paragraph-bold text-dark-100">Croatia</text>
                  <Image source={images.arrowDown} className="size-3" resizeMode="contain"/>
                </TouchableOpacity>
              </View>
                <CartButton/>
            </View>
          )}
        />
        
     </SafeAreaView>
  );
}
