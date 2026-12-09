import type { Movie, Review } from '@/types';

// 메인 영화 추출
export const getMainMovie = (movies: Movie[], mainMovieId: number) =>
    movies.find((movie) => movie.id === mainMovieId);

// 추천 영화 추출
export const getRecommendedMovies = (
    movies: Movie[],
    recommendedMovieIds: number[]
) => movies.filter((movie) => recommendedMovieIds.includes(movie.id));

// 메인 영화 리뷰 추출
export const getMainReviews = (reviews: Review[], mainMovieId: number) =>
    reviews.filter((review) => review.movieId === mainMovieId);

// 메인 영화 리뷰 개수 계산
export const getReviewCount = (mainReviews: Review[]) => mainReviews.length;

// 메인 영화 리뷰 평점 계산
export const getAverageRating = (mainReviews: Review[]) =>
    mainReviews.length > 0
        ? mainReviews.reduce((sum, review) => sum + review.rating, 0) /
          mainReviews.length
        : 0;
