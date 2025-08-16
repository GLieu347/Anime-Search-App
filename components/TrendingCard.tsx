import {View, Text, TouchableOpacity, Image} from 'react-native'
import React from 'react'
import {Link} from "expo-router";

const TrendingCard = ({mal_id, title, images}: TrendingCardProps) => {
    return (
        <Link href={`/anime/${mal_id}`} asChild>
            <TouchableOpacity className="w-32 relative pl-5">
                <Image
                    source={{ uri: images?.jpg?.image_url || images?.jpg?.small_image_url}}
                    className="w-full h-48 rounded-lg"
                    resizeMode="cover"
                />

                <Text className="text-sm font-bold mt-2 text-dark-200" numberOfLines={3}>
                    {title}
                </Text>


            </TouchableOpacity>
        </Link>
    )
}

export default TrendingCard