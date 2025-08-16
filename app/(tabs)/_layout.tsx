import { View, Text } from 'react-native'
import React from 'react'
import {Tabs} from "expo-router";
import {icons} from '@/constants/icons';
import {images} from '@/constants/images';
import {Image} from "react-native";
import {ImageBackground} from "react-native";

const TabIcon = ({ focused, icon, title }: any) => {
    if(focused) {
        return (
            <ImageBackground
                source={images.yellow_gradient}
                className="flex flex-row w-full
        flex-1 min-w-[112px] min-h-14 mt-4 justify-center items-center
        rounded-full overflow-hidden"
            >
                <Image source={icon}
                       tintColor="#151312" className="size-5"/>
                <Text
                    className=" text-secondary text-base font-semibold
        ml-2">{title}</Text>
            </ImageBackground>
        )
    }

    return (
        <View className="size-full justify-center items-center
         mt-4 rounded-full">
            <Image source={icon} tintColor="A8B5DB"
                   className="size-5" />
        </View>
    )
}

const _Layout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    width: '110%',
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'stretch'
                },
                tabBarStyle: {
                    backgroundColor: '000000',
                    borderRadius: 60,
                    marginHorizontal: 10,
                    marginBottom: 36,
                    height: 52,
                    position: 'absolute',
                    overflow: 'hidden',
                    borderWidth: 1,
                    borderColor: '0f0D23',
                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.home}
                            title="Home"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: 'Search',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.search}
                            title="Search"
                        />
                    )
                }}
            />
        </Tabs>
    )
}

export default _Layout