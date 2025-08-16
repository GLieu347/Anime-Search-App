import {ActivityIndicator, FlatList, Image, ScrollView, Text, View} from "react-native";
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import {useRouter} from "expo-router";
import useFetch from "@/services/useFetch";
import {fetchAnime} from "@/services/api";
import AnimeCard from "@/components/AnimeCard";
import Search from "@/app/(tabs)/search";
import {useState} from "react";
import fetchTrendingAnime from "@/services/trending";
import TrendingCard from "@/components/TrendingCard";



export default function Index() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');

    const {
        data: trendingAnime,
        loading: trendingLoading,
        error: trendingError,
    } = useFetch(fetchTrendingAnime);

    const {
        data: anime,
        loading: animeLoading,
        error: animeError,
    } = useFetch(() => fetchAnime({
        query: '',
}))

    return (
        <View className="flex-1 bg-yellow-300">
            <Image source={images.p4_menu}
                   className="absolute w-full z-0" />
            <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}
                        contentContainerStyle={{minHeight: "100%", paddingBottom: 10}}>
                <Image source={images.p4_tv} className="w-12 h-10
                mt-20 mb-5 mx-auto" />

                {animeLoading || trendingLoading ? (
                    <ActivityIndicator
                        size="large"
                        color="0000ff"
                        className="mt-10 self-center"
                    />
                ) : animeError || trendingError ? (
                    <Text>Error: {animeError?.message || trendingError?.message}</Text>
                ) : (
                    <View className="flex-1 mt-5">
                        <SearchBar
                            onPress={() => {
                                router.push("/search");
                            }}
                            placeholder="Search for an anime..."
                        />

                        {trendingAnime && (
                            <View className="mt-10">
                                <Text className="text-lg text-black
                                 font-bold mt-5 mb-3">Trending Anime</Text>
                            </View>
                        )}

                        <>
                            <FlatList
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                ItemSeparatorComponent={() => <View className="w-4" />}
                                className='mb-4 mt-3'
                                data={trendingAnime}
                                renderItem={({item, index }) => (
                                    <TrendingCard {...item} />
                                )}
                                keyExtractor={(item) => item.mal_id.toString()}
                        />

                            <Text className="text-lg text-black
                            font-bold mt-5 mb-3">Top Anime</Text>

                            <FlatList
                                data={anime}
                                renderItem={({ item }) => (
                                    <View className="flex-1 mx-1 mb-3">
                                        <AnimeCard
                                            {...item}
                                        />
                                    </View>
                                )}
                                keyExtractor={(item) => item.mal_id.toString()}
                                numColumns={3}
                                columnWrapperStyle={{
                                    justifyContent: 'flex-start',
                                    gap: 10,
                                    paddingRight: 5,
                                    marginBottom: 10
                                }}
                                className="mt-2 pb-32"
                                scrollEnabled={false}
                            />
                        </>
                    </View>
                )}
            </ScrollView>
        </View>
      );
}


