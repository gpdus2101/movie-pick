import { useEffect, useState } from 'react';
import type { ViewMode } from '@/lib/types';
// Component
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MovieListPage from '@/pages/MovieListPage';
import MovieDetailPage from '@/pages/MovieDetailPage';
// Custom Hook
import { useMoviesAndReviews } from '@/hooks/useMoviesAndReviews';
import { MOVIE_LIKED } from '@/lib/constants';

function App() {
    const {
        movies,
        reviews,
        setSelectedMovieId,
        status,
        selectedMovie,
        selectedMovieReviews,
        reviewCount,
        averageRating,
        recommendedMovies,
    } = useMoviesAndReviews();
    const [viewMode, setViewMode] = useState<ViewMode>('list');
    const [likedIds, setLikedIds] = useState<number[]>([]);
    const [showLikedOnly, setShowLikedOnly] = useState(false);

    // 찜 목록 보기일 때는 찜한 영화만 보여줌
    const visibleMovies = showLikedOnly
        ? movies.filter((movie) => likedIds.includes(movie.id))
        : movies;

    // 목록 페이지로 이동 (likedOnly: 찜한 영화만 볼지 여부)
    const goToList = (likedOnly: boolean) => {
        setSelectedMovieId(null);
        setViewMode('list');
        setShowLikedOnly(likedOnly);
    };

    const toggleLiked = (id: number) => {
        if (likedIds.includes(id)) {
            // 찜 해제
            const filteredIds = likedIds.filter((liked) => liked !== id);
            setLikedIds(filteredIds);
        } else {
            // 찜 하기
            setLikedIds([...likedIds, id]);
        }
    };

    // 찜 목록 불러오기
    useEffect(() => {
        const savedLiked = localStorage.getItem(MOVIE_LIKED);

        if (savedLiked) {
            setLikedIds(JSON.parse(savedLiked));
        }
    }, []);

    // 찜 목록 저장하기
    useEffect(() => {
        if (status === 'loading') return;

        localStorage.setItem(MOVIE_LIKED, JSON.stringify(likedIds));
    }, [likedIds, status]);

    return (
        <div className='flex flex-col min-h-screen bg-stone-100 text-gray-200 tracking-tight'>
            <Header
                onGo={() => goToList(false)}
                onGoLiked={() => goToList(true)}
                likedCount={likedIds.length}
                showLikedOnly={viewMode === 'list' && showLikedOnly}
            />
            <main className='flex-1 px-6 pt-10 pb-20 bg-[#1c2541]'>
                <div className='mx-auto max-w-5xl'>
                    {viewMode === 'list' ? (
                        <>
                            {/* 메인 페이지 */}
                            {status === 'loading' ? (
                                <div>불러오는 중...</div>
                            ) : status === 'error' ? (
                                <div>
                                    영화를 불러오지 못했습니다
                                    <div className='button'>다시 시도</div>
                                </div>
                            ) : showLikedOnly && visibleMovies.length === 0 ? (
                                <div>찜한 영화가 없습니다.</div>
                            ) : movies ? (
                                <MovieListPage
                                    movies={visibleMovies}
                                    reviews={reviews}
                                    onGo={(id) => {
                                        setSelectedMovieId(id);
                                        setViewMode('detail');
                                    }}
                                    likedIds={likedIds}
                                    toggleLiked={toggleLiked}
                                />
                            ) : (
                                <div>리스트가 없습니다.</div>
                            )}
                        </>
                    ) : (
                        <>
                            {/* 상세 페이지 */}
                            {selectedMovie ? (
                                <MovieDetailPage
                                    selectedMovie={selectedMovie}
                                    reviewCount={reviewCount}
                                    averageRating={averageRating}
                                    selectedMovieReviews={selectedMovieReviews}
                                    recommendedMovies={recommendedMovies}
                                    onGo={() => goToList(showLikedOnly)}
                                    likedIds={likedIds}
                                    toggleLiked={toggleLiked}
                                />
                            ) : (
                                <div>선택한 영화를 찾을 수 없습니다.</div>
                            )}
                        </>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default App;
