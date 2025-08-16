import {View, Text, ScrollView, Image, TouchableOpacity, SafeAreaView, ActivityIndicator} from 'react-native'
import React from 'react'
import {router, useLocalSearchParams, useRouter} from "expo-router";
import {fetchAnimeDetails} from "@/services/api";
import useFetch from "@/services/useFetch";
import { icons } from "@/constants/icons";

interface AnimeInfoProps {
    label: string;
    value?: string | number | null;
}

const AnimeInfo = ({ label, value }: AnimeInfoProps) => (
    <View className="flex-col items-start justify-center mt-5">
        <Text className="text-light-200 font-normal text-sm">
            {label}
        </Text>
        <Text className="text-light-100 font-bold text-sm mt-2">
            {value || 'N/A'}
        </Text>
    </View>

)

const AnimeDetails = () => {
    const router = useRouter();
    const { id } = useLocalSearchParams();

    const { data: anime, loading } = useFetch(() => fetchAnimeDetails(id as string));

    const image_path = anime?.images?.jpg?.image_url ||
        anime?.images?.jpg?.small_image_url ||
        anime?.images?.large_image_url;

    if (loading)
        return (
            <SafeAreaView className="bg-primary flex-1">
                <ActivityIndicator />
            </SafeAreaView>
        );

    return (
        <View className="bg-primary flex-1">
            <ScrollView contentContainerStyle={{paddingBottom: 80}}>
                <View>
                    <Image source={{ uri: image_path}}
                           className="w-full h-[550px]"
                           resizeMode="stretch" />
                </View>

                <View className="flex-col items-start justify-center mt-5 px-5">
                    <Text className="text-white font-bold
                        text-xl">{anime?.title}</Text>
                    <View className="flex-row items-center gap-x-1 mt-2">
                        <Text className="text-light-200 text-sm">
                            {anime?.type === "TV" ?
                                anime?.year: anime?.aired.from?.split("-")[0]}
                            {'\n'}
                            {anime?.type === "TV" ?
                                `Episodes: ${anime?.episodes} `:
                                `Duration: ${anime?.duration?.replace(" per ep", "")}`}
                        </Text>
                    </View>

                    <View className="flex-row items-center bg-dark-200 px-2
                        py-1 rounded-md gap-x-1 mt-2">
                        <Image source={icons.orange_star} className="size-4" />
                        <Text className="text-white font-bold text-sm">
                            {anime?.score ?? 'N/A'}
                        </Text>
                        <Text className="text-light-200 text-sm">
                            ({anime?.members.toLocaleString('en-US')} members)
                        </Text>
                    </View>

                    <AnimeInfo label="English Title" value={anime?.title_english} />

                    <AnimeInfo label="Synopsis" value={anime?.synopsis} />

                    <AnimeInfo label="Genres" value={anime?.genres?.map
                    ((g) => g.name).join(', ') || 'N/A'} />

                    <View className="flex flex-row justify-between w-1/2">
                        <AnimeInfo label="Type" value={anime?.type} />
                        <AnimeInfo label="Studios" value={anime?.studios?.map
                        ((s) => s.name).join(', ') || 'N/A'} />
                    </View>

                    <AnimeInfo label="Demographic" value={anime?.demographics?.map
                        ((d) => d.name).join(', ') || 'N/A'} />

                    <AnimeInfo label="Age Rating" value={anime?.rating} />

                </View>
            </ScrollView>

            <TouchableOpacity className="absolute bottom-5 left-0 right-0 mx-5
                bg-accent rounded-lg py-3.5 flex flex-row
                items-center justify-center z-50" onPress={router.back}>
                <Image source={icons.arrow} className="size-5 mr-1 mt-0.5
                    rotate-180" tintColor="#fff" />
                <Text className="text-white font-semibold text-base">Go back</Text>
            </TouchableOpacity>
        </View>
    )
}

export default AnimeDetails
