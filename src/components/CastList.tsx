import type { Movie } from '@/lib/types';

interface CastListProps {
    movie: Movie;
}

export default function CastList({ movie }: CastListProps) {
    return (
        <section id='castList' className='mt-10'>
            <p className='text-2xl font-medium pb-3'>출연진</p>
            <ul className='flex gap-1 sm:gap-6 overflow-hidden overflow-x-auto'>
                {movie.cast.map((item) => (
                    <>
                        <li
                            key={item.id}
                            className='hidden sm:flex shrink-0 w-43 flex-col bg-slate-700 pb-3 rounded-2xl overflow-hidden shadow-lg cursor-pointer transition duration-300 ease-in-out hover:bg-slate-600'>
                            <div className='w-full h-40'>
                                <img
                                    className='w-full h-full object-cover'
                                    src={
                                        item.profileImage ||
                                        '/public/no-profile.png'
                                    }
                                    alt={item.name}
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
                            key={item.id}
                            className='sm:hidden flex shrink-0 w-28 flex-col items-center cursor-pointer text-center'>
                            <div className='w-25 h-25 rounded-full overflow-hidden mb-2'>
                                <img
                                    className='w-full h-full object-cover'
                                    src={
                                        item.profileImage ||
                                        '/public/no-profile.png'
                                    }
                                    alt={item.name}
                                />
                            </div>
                            <div className='text-xs'>{item.name}</div>
                            <div className='text-sm font-bold mt-1'>
                                {item.role}
                            </div>
                        </li>
                    </>
                ))}
            </ul>
        </section>
    );
}
