import type { Movie } from '@/lib/types';

interface MovieInfoProps {
    movie: Movie;
    reviewCount: number;
    averageRating: number;
}

export default function MovieInfo({
    movie,
    reviewCount,
    averageRating,
}: MovieInfoProps) {
    return (
        <section
            id='movieInfo'
            className='flex flex-col sm:flex-row sm:items-center gap-10'>
            <div className='w-60 h-80 rounded-xl overflow-hidden shadow-2xl mx-auto sm:mx-0'>
                <img
                    className='w-full h-full object-cover'
                    src={movie.poster}
                    alt={movie.title}
                />
            </div>
            <div>
                <div className='flex items-center gap-2'>
                    <span className='badge' data-rating={movie.rating}>
                        {movie.rating}
                    </span>
                    <span
                        className='badge'
                        data-status={
                            movie.status === '상영 예정'
                                ? 'soon'
                                : movie.status === '상영 중'
                                  ? 'ing'
                                  : movie.status === '상영 종료'
                                    ? 'end'
                                    : ''
                        }>
                        {movie.status}
                    </span>
                </div>
                <p className='font-bold text-4xl mt-3 mb-2'>{movie.title}</p>
                <div className='leading-7'>
                    <ul className='flex items-center text-gray-400'>
                        <li className="flex items-center after:content-[''] after:bg-gray-400 after:w-0.5 after:h-0.5 after:rounded-full after:mx-1">
                            {movie.releaseDate}
                        </li>
                        <li className="flex items-center after:content-[''] after:bg-gray-400 after:w-0.5 after:h-0.5 after:rounded-full after:mx-1">
                            {movie.genre}
                        </li>
                        <li>
                            {Math.round(movie.runningTime / 60)}시간{' '}
                            {Math.round(movie.runningTime % 60)}분
                        </li>
                    </ul>
                    <div className='flex items-center gap-2'>
                        <p>감독</p>
                        <p>{movie.director}</p>
                    </div>
                    <div className='flex items-center gap-1'>
                        <div className='flex items-center'>
                            <span className='mr-1'>⭐</span>
                            <span>{averageRating.toFixed(1)}</span>
                            <span className='mx-0.5'>/</span>
                            <span>5</span>
                        </div>
                        <div>(리뷰 {reviewCount}개)</div>
                    </div>
                    {/* TODO: 찜 toggle 버튼 */}
                </div>
            </div>
        </section>
    );
}
