import { useState, useEffect } from 'react';
import type { LoadStatus, Movie, Review } from '@/lib/types';
import { fetchMovies } from '@/api/movies';
import { calAverageRating } from '@/utils/calAverageRating';

export type MoviesAndReviewsReturn = {
    movies: Movie[];
    reviews: Review[];
    selectedMovieId: number | null;
    setSelectedMovieId: React.Dispatch<React.SetStateAction<number | null>>;
    status: LoadStatus;
    selectedMovie: Movie | undefined;
    selectedMovieReviews: Review[];
    reviewCount: number;
    averageRating: number;
    recommendedMovies: Movie[];
    retry: () => void;
};

const recommendedMovieIds = [2, 3, 4];

export function useMoviesAndReviews(): MoviesAndReviewsReturn {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [selectedMovieId, setSelectedMovieId] = useState<number | null>(1);
    const [status, setStatus] = useState<LoadStatus>('loading');
    // 값이 바뀌면 영화 데이터를 다시 불러옴
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        async function load() {
            try {
                const data = await fetchMovies();
                setMovies(data.movies);
                setReviews(data.reviews);
                setStatus('success');
            } catch (error) {
                console.warn(
                    error instanceof Error ? error.message : '알 수 없는 오류'
                );
                setStatus('error');
            }
        }
        load();
    }, [reloadKey]);

    // 다시 시도
    const retry = () => {
        setStatus('loading');
        setReloadKey((key) => key + 1);
    };

    // 선택한 영화
    const selectedMovie = movies.find((movie) => movie.id === selectedMovieId);

    // 선택한 영화의 리뷰
    const selectedMovieReviews = reviews.filter(
        (review) => review.movieId === selectedMovieId
    );

    // 리뷰 개수
    const reviewCount = selectedMovieReviews.length;

    // 평균 평점 계산
    const averageRating = calAverageRating(selectedMovieReviews);

    // 추천 영화
    const recommendedMovies = movies.filter((movie) =>
        recommendedMovieIds.includes(movie.id)
    );

    return {
        movies,
        reviews,
        selectedMovieId,
        setSelectedMovieId,
        status,
        selectedMovie,
        selectedMovieReviews,
        reviewCount,
        averageRating,
        recommendedMovies,
        retry,
    };
}
