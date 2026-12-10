import type { Movie, Review } from '@/lib/types';
import MovieInfo from '@/components/MovieInfo';
import Synopsis from '@/components/Synopsis';
import CastList from '@/components/CastList';
import ReviewList from '@/components/ReviewList';
import RecommendedMovies from '@/components/RecommendedMovies';

type MovieDetailPageProps = {
    selectedMovie: Movie;
    reviewCount: number;
    averageRating: number;
    selectedMovieReviews: Review[];
    recommendedMovies: Movie[];
};

function MovieDetailPage({
    selectedMovie,
    reviewCount,
    averageRating,
    selectedMovieReviews,
    recommendedMovies,
}: MovieDetailPageProps) {
    return (
        <>
            <MovieInfo
                movie={selectedMovie}
                reviewCount={reviewCount}
                averageRating={averageRating}
            />
            <Synopsis movie={selectedMovie} />
            <CastList movie={selectedMovie} />
            <ReviewList reviews={selectedMovieReviews} />
            <RecommendedMovies movies={recommendedMovies} />
        </>
    );
}

export default MovieDetailPage;
