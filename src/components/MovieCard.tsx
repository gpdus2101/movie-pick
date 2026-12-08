import type { Movie } from '@/types';

interface MovieCardProps {
    movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
    return (
        <li
            className='group sm:flex-[0_0_calc((100%-3rem)/3)] rounded-2xl overflow-hidden shadow-lg bg-cover bg-center cursor-pointer'
            style={{ backgroundImage: `url(${movie.poster})` }}>
            <div className='bg-slate-700/95 px-5 py-4 mt-40 sm:mt-35 group-hover:bg-slate-600/95'>
                <p>{movie.title}</p>
                <span className="text-gray-400 inline-flex movies-center after:content-[''] after:bg-gray-400 after:w-0.5 after:h-0.5 after:rounded-full after:mx-1">
                    {movie.genre}
                </span>
                <span className='text-gray-400'>
                    {Math.round(movie.runningTime / 60)}시간{' '}
                    {Math.round(movie.runningTime % 60)}분
                </span>
            </div>
        </li>
    );
}
