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
    onGo: () => void;
    likedIds: string[];
    toggleLiked: (id: number) => void;
};

function MovieDetailPage({
    selectedMovie,
    reviewCount,
    averageRating,
    selectedMovieReviews,
    recommendedMovies,
    onGo,
    likedIds,
    toggleLiked,
}: MovieDetailPageProps) {
    const isLiked = likedIds.includes(selectedMovie.id);

    return (
        <>
            <button
                type='button'
                className='border border-slate-600 bg-slate-900 px-5 py-3 text-lg rounded-2xl mb-5 cursor-pointer transition duration-300 ease-in-out hover:bg-(--color-400) hover:border-(--color-400) hover:text-stone-800 hover:font-semibold'
                onClick={() => onGo()}>
                목록으로
            </button>
            <MovieInfo
                movie={selectedMovie}
                reviewCount={reviewCount}
                averageRating={averageRating}
                isLiked={isLiked}
                toggleLiked={toggleLiked}
            />
            <Synopsis movie={selectedMovie} />
            <CastList movie={selectedMovie} />
            <ReviewList reviews={selectedMovieReviews} />
            <RecommendedMovies movies={recommendedMovies} />
        </>
    );
}

export default MovieDetailPage;
