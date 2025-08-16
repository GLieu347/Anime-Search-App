import {Image, Text, TouchableOpacity, View} from 'react-native'
import React from 'react'
import {Link} from "expo-router";
import {icons} from "@/constants/icons";

const AnimeCard = ( { mal_id, images, title,
                        type, status, score}: Anime) => {
    console.log(mal_id);

    return (
        <Link href={`/anime/${mal_id}`} asChild>
            <TouchableOpacity className='flex-1'>
                <Image
                    source={{
                        uri: images?.jpg?.image_url || images?.jpg?.small_image_url
                    }}
                    className="w-full h-52 rounded-lg"
                    resizeMode="cover"
                />

                <Text className="text-sm font-bold text-black
                mt-2" numberOfLines={3}>{title}</Text>

                <View className="flex-row items-center
                justify-start gap-x-1">
                    <Image source={icons.orange_star}
                           className="size-4" />
                    <Text className="text-xs text-black
                    font-bold uppercase">{score ? score.toFixed(2): 'N/A'}</Text>
                </View>
            </TouchableOpacity>
        </Link>
    )
}

export default AnimeCard
