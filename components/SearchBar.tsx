import {StyleSheet, Image, Text, TextInput, View} from 'react-native'
import React from 'react'
import {icons} from '@/constants/icons';

interface Props {
    placeholder: string;
    value?: string;
    onChangeText?: (text: string) => void;
    onPress?: () => void;
}

const SearchBar = ({placeholder, value, onChangeText, onPress}: Props) => {
    return (
        <View className="flex-row items-center bg-light-200
        rounded-full px-5 py-4">
            <Image source={icons.search} className="size-7"
            resizeMode="contain" tintColor="#000000" />
            <TextInput
                onPress={onPress}
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                placeholderTextColor="#000000"
                className="flex-1 ml-2 text-black"
            />
        </View>
    )
}

export default SearchBar
