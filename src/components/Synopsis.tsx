import type { Movie } from '@/lib/types';

interface SynopsisProps {
    movie: Movie;
}

export default function Synopsis({ movie }: SynopsisProps) {
    return (
        <section className='mt-10'>
            <p className='text-2xl font-medium pb-3'>줄거리</p>
            <div className='leading-6'>{movie.plot}</div>
        </section>
    );
}
