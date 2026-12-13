import type { Movie } from '@/lib/types';
import StarIcon from '@/components/StarIcon';
import HeartIcon from '@/components/HeartIcon';
import PosterImage from '@/components/PosterImage';

type MovieCardProps =
    | {
          movie: Movie;
          viewMode: 'list';
          averageRating: number;
          reviewCount: number;
          onGo: (id: number) => void;
          isLiked: boolean;
          toggleLiked: (id: number) => void;
      }
    | {
          movie: Movie;
          viewMode: 'detail';
          averageRating?: never;
          reviewCount?: never;
          onGo: (id: number) => void;
          isLiked?: never;
          toggleLiked?: never;
      };

export default function MovieCard({
    movie,
    viewMode,
    averageRating,
    reviewCount,
    onGo,
    isLiked,
    toggleLiked,
}: MovieCardProps) {
    const cardLayoutClass =
        viewMode === 'list'
            ? 'sm:flex-[0_0_calc((100%-1.5rem)/2)] lg:flex-[0_0_calc((100%-4.5rem)/4)]'
            : 'sm:flex-[0_0_calc((100%-3rem)/3)]';

    return (
        <li
            className={`group ${cardLayoutClass} rounded-2xl overflow-hidden shadow-lg cursor-pointer`}
            onClick={() => onGo(movie.id)}>
            <PosterImage
                className='w-full h-40 sm:h-35'
                src={movie.poster}
                alt={movie.title}
            />
            <div className='bg-slate-700/95 px-5 py-4 group-hover:bg-slate-600/95'>
                <p>{movie.title}</p>
                <div>
                    <span className="text-gray-400 inline-flex movies-center after:content-[''] after:bg-gray-400 after:w-0.5 after:h-0.5 after:rounded-full after:mx-1">
                        {movie.genre}
                    </span>
                    <span className='text-gray-400'>
                        {Math.round(movie.runningTime / 60)}시간{' '}
                        {Math.round(movie.runningTime % 60)}분
                    </span>
                </div>
                {viewMode === 'list' && (
                    <div className='flex justify-between mt-5'>
                        <div className='flex items-center'>
                            <span className='mr-1'>
                                <StarIcon />
                            </span>
                            <span className='text-amber-300 font-semibold'>
                                {reviewCount !== 0
                                    ? averageRating.toFixed(1)
                                    : '리뷰 없음'}
                            </span>
                        </div>
                        <button
                            type='button'
                            className='cursor-pointer transition duration-300 ease-in-out hover:scale-110'
                            aria-label={isLiked ? '찜 해제' : '찜 하기'}
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleLiked(movie.id);
                            }}>
                            <HeartIcon filled={isLiked} />
                        </button>
                    </div>
                )}
            </div>
        </li>
    );
}
