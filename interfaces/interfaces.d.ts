interface Anime {
  mal_id: number;
  title: string;
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  original_language: string;
  original_title: string;
  synopsis: string;
  popularity: number;
  images;
  video: boolean;
  score: number;
  vote_count: number;
  status: string;
  type: string;
  aired: string;
  season: string;
  year: number;
}

interface TrendingAnime {
  searchTerm: string;
  mal_id: number;
  title: string;
  count: number;
  poster_url: string;
    status: string;
    type: string;
    aired: string;
    season: string;
    year: number;
    score: number;
    adult: boolean;
    backdrop_path: string;
    genre_ids: number[];
    original_language: string;
    original_title: string;
    synopsis: string;
    popularity: number;
    images;
    video: boolean;
}

interface AnimeDetails {
  homepage: string | null;
  id: number;
  popularity: number;
  poster_path: string | null;
  production_companies: {
    id: number;
    logo_path: string | null;
    name: string;
    origin_country: string;
  }[];
  production_countries: {
    iso_3166_1: string;
    name: string;
  }[];
  runtime: number | null;
  spoken_languages: {
    english_name: string;
    iso_639_1: string;
    name: string;
  }[];
  status: string;
  title: string;
  vote_count: number;
  images;
  year: number;
  episodes: string;
  duration: string;
  type: string;
  aired: {
      from: string,
      to: string
  };
  score: number;
  members: number
    scored_by: number,
    rank: number,
    favorites: number,
    synopsis: string,
    background: string,
    season: string,
    genres: [
        {
            mal_id: number,
            type: string,
            name: string,
            url: string
        }
    ],
    studios: [
        {
            mal_id: number,
            type: string,
            name: string,
            url: string
        }
    ],
    demographics: [
        {
            mal_id: number,
            type: string,
            name: string,
            url: string
        }
    ],
    rating: string,
    title_english: string,
}

interface TrendingCardProps {
  anime: TrendingAnime;
  mal_id: number;
  title: string;
  images;
    score: number;
    vote_count: number;
    status: string;
    type: string;
    aired: string;
    season: string;
    year: number;
    index: number;

}
