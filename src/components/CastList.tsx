import { Fragment } from 'react';
import type { Movie } from '@/lib/types';

const NO_PROFILE_IMAGE = '/images/no-profile.png';

// 이미지 주소가 깨졌을 때 기본 이미지로 교체
const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.onerror = null; // 기본 이미지도 실패할 때 무한 반복 방지
    e.currentTarget.src = NO_PROFILE_IMAGE;
};

interface CastListProps {
    movie: Movie;
}

export default function CastList({ movie }: CastListProps) {
    return (
        <section id='castList' className='mt-10'>
            <p className='text-2xl font-medium pb-3'>출연진</p>
            <ul className='flex gap-1 sm:gap-6 overflow-hidden overflow-x-auto'>
                {movie.cast.map((item) => (
                    <Fragment key={item.id}>
                        <li
                            className='hidden sm:flex shrink-0 w-43 flex-col bg-slate-700 pb-3 rounded-2xl overflow-hidden shadow-lg cursor-pointer transition duration-300 ease-in-out hover:bg-slate-600'>
                            <div className='w-full h-40'>
                                <img
                                    className='w-full h-full object-cover'
                                    src={item.profileImage || NO_PROFILE_IMAGE}
                                    alt={item.name}
                                    onError={handleImageError}
                                />
                            </div>
                            <div className='pt-3 px-4 sm:px-5 text-sm'>
                                {item.name}
                            </div>
                            <div className='px-4 sm:px-5 font-bold leading-7'>
                                {item.role}
                            </div>
                        </li>
                        <li
                            className='sm:hidden flex shrink-0 w-28 flex-col items-center cursor-pointer text-center'>
                            <div className='w-25 h-25 rounded-full overflow-hidden mb-2'>
                                <img
                                    className='w-full h-full object-cover'
                                    src={item.profileImage || NO_PROFILE_IMAGE}
                                    alt={item.name}
                                    onError={handleImageError}
                                />
                            </div>
                            <div className='text-xs'>{item.name}</div>
                            <div className='text-sm font-bold mt-1'>
                                {item.role}
                            </div>
                        </li>
                    </Fragment>
                ))}
            </ul>
        </section>
    );
}
