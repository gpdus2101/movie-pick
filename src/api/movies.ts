import type { Movie, Review } from '@/lib/types';

interface MovieResponse {
    movies: Movie[];
    reviews: Review[];
    mainMovieId: number;
    recommendedMovieIds: number[];
}

export async function fetchMovies(): Promise<MovieResponse> {
    const res = await fetch('/api/movies.json', {
        cache: 'no-store',
    });

    if (!res.ok) {
        throw new Error('데이터를 불러오지 못했습니다.');
    }

    return res.json();
}
