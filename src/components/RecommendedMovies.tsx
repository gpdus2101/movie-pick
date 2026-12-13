import type { Movie } from '@/lib/types';
import MovieCard from '@/components/MovieCard';

interface RecommendedMoviesProps {
    movies: Movie[];
    onSelectMovie: (id: number) => void;
}

export default function RecommendedMovies({
    movies,
    onSelectMovie,
}: RecommendedMoviesProps) {
    return (
        <section className='mt-10'>
            <p className='text-2xl font-medium pb-3'>함께 보면 좋은 영화</p>
            <ul className='flex flex-col sm:flex-row gap-4 sm:gap-6'>
                {movies.map((item) => (
                    <MovieCard
                        key={item.id}
                        movie={item}
                        viewMode='detail'
                        onGo={onSelectMovie}
                    />
                ))}
            </ul>
        </section>
    );
}
