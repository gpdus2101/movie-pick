import { useEffect, useState } from 'react';
import type { Movie, Review } from '@/lib/types';
import MovieCard from '@/components/MovieCard';
import { calAverageRating } from '@/utils/calAverageRating';

type MovieListPageProps = {
    movies: Movie[];
    reviews: Review[];
    onGo: (id: number) => void;
    likedIds: string[];
    toggleLiked: (id: number) => void;
};

function MovieListPage({
    movies,
    reviews,
    onGo,
    likedIds,
    toggleLiked,
}: MovieListPageProps) {
    const [inputQuery, setInputQuery] = useState('');
    const [genreQuery, setGenreQuery] = useState('전체');
    const genreTabs = [
        '전체',
        'SF',
        '드라마',
        '스릴러',
        '액션',
        '코미디',
        '로맨스',
        '공포',
        '판타지',
        '애니메이션',
        '다큐멘터리',
    ];
    const filtered = movies.filter((movie) => {
        const isTitleMatch = movie.title.includes(inputQuery.trim());

        if (genreQuery !== '전체') {
            return isTitleMatch && movie.genre === genreQuery;
        }

        return isTitleMatch;
    });

    return (
        <section>
            <div className='flex flex-col gap-3 mb-5'>
                <input
                    type='text'
                    className='w-full sm:w-100 border rounded-xl border-slate-500 bg-slate-700 p-3'
                    placeholder='🔎 영화 제목 검색'
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                />

                <div className='w-full max-w-full overflow-x-auto overflow-y-hidden pb-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900/10'>
                    <ul className='flex w-max min-w-full items-center gap-2 sm:gap-3'>
                        {genreTabs.map((tab) => (
                            <li
                                className={`shrink-0 border px-3 py-1 rounded-2xl cursor-pointer transition duration-300 ease-in-out
                            ${
                                genreQuery === tab
                                    ? 'bg-(--color-400) border-(--color-400) text-stone-800 font-semibold'
                                    : 'border-slate-500 hover:bg-(--color-400) hover:border-(--color-400) hover:text-stone-800 hover:font-semibold text-sm sm:text-base'
                            }`}
                                onClick={() => {
                                    setGenreQuery(tab);
                                }}>
                                {tab}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <ul className='flex flex-wrap flex-col sm:flex-row gap-4 sm:gap-6'>
                {filtered.map((item) => {
                    // 현재 영화에 해당하는 리뷰 필터링
                    const movieReviews = reviews.filter(
                        (review) => review.movieId === item.id
                    );

                    // 리뷰 개수
                    const reviewCount = movieReviews.length;

                    // 평균 평점 계산
                    const averageRating = calAverageRating(movieReviews);

                    // 찜 여부
                    const isLiked = likedIds.includes(item.id);

                    return (
                        <MovieCard
                            key={item.id}
                            movie={item}
                            viewMode='list'
                            averageRating={averageRating}
                            reviewCount={reviewCount}
                            onGo={onGo}
                            likedIds={likedIds}
                            isLiked={isLiked}
                            toggleLiked={toggleLiked}
                        />
                    );
                })}
            </ul>
        </section>
    );
}

export default MovieListPage;
