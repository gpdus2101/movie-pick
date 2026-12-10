import { useState } from 'react';
import type { ViewMode } from '@/lib/types';
// Component
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MovieListPage from '@/pages/MovieListPage';
import MovieDetailPage from '@/pages/MovieDetailPage';
// Custom Hook
import { useMoviesAndReviews } from '@/hooks/useMoviesAndReviews';

function App() {
    const {
        movies,
        reviews,
        selectedMovieId,
        setSelectedMovieId,
        status,
        selectedMovie,
        selectedMovieReviews,
        reviewCount,
        averageRating,
        recommendedMovies,
    } = useMoviesAndReviews();
    const [viewMode, setViewMode] = useState<ViewMode>('list');

    return (
        <div className='flex flex-col min-h-screen bg-stone-100 text-gray-200 tracking-tight'>
            <Header />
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
                            ) : movies ? (
                                <MovieListPage
                                    movies={movies}
                                    reviews={reviews}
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
