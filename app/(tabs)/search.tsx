import {View, Text, FlatList, ActivityIndicator} from 'react-native'
import React, {useEffect, useState} from 'react'
import {images} from "@/constants/images";
import {Image} from "react-native";
import AnimeCard from "@/components/AnimeCard";
import {useRouter} from "expo-router";
import useFetch from "@/services/useFetch";
import {fetchAnime} from "@/services/api";
import SearchBar from "@/components/SearchBar";

const Search = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const {
        data: anime = [],
        loading,
        error,
        refetch: loadAnime,
        reset,
    } = useFetch(() => fetchAnime({
        query: searchQuery
    }), false)

    useEffect(() => {
        const timeoutId = setTimeout(async () => {
            if (searchQuery.trim()) {
                await loadAnime();
            } else {
                reset()
            }
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchQuery]);

    return (
        <View className="flex-1 bg-yellow-300">
            <Image source={images.p4_menu} className="flex-1 absolute w-full z-0"
            resizeMode="cover" />

            <FlatList
                data={anime}
                renderItem={({item}) => <AnimeCard {...item} />}
                keyExtractor={(item) => item.mal_id.toString()}
                className="px-5"
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: 'center',
                    gap: 16,
                    marginVertical: 16
                }}
                contentContainerStyle={{ paddingBottom: 100 }}
                ListHeaderComponent={
                    <>
                        <View className="w-full flex-row justify-center
                        mt-20 items-center">
                            <Image source={images.p4_tv} className="w-12 h-10" />
                        </View>

                        <View className="my-5">
                            <SearchBar
                                placeholder="Search anime..."
                                value={searchQuery}
                                onChangeText={(text: string) => setSearchQuery(text)}
                            />
                        </View>

                        {loading && (
                            <ActivityIndicator size="large" color="0000ff"
                                               className="my-3" />
                        )}

                        {error && (
                            <Text className="text-red-500 px-5 my-3">
                                Error: {error.message}
                            </Text>
                        )}

                        {!loading && !error && searchQuery.trim()
                            && anime?.length > 0 && (
                                <Text className="text-xl text-black font-bold">
                                    Search Results for{' '}
                                    <Text className='text-blue-600'>{searchQuery}</Text>
                                </Text>
                        )}
                    </>
                }
                ListEmptyComponent={
                    !loading && !error ? (
                        <View className="mt-10 px-5">
                            <Text className="text-center text-dark-200">
                                {searchQuery.trim() ? 'No anime found' :
                                    'Search for an anime'}
                            </Text>
                        </View>
                    ) : null
                }
            />
        </View>
    )
}

export default Search