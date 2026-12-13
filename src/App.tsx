import { useState } from 'react';
import type { ViewMode } from '@/lib/types';
// Component
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MovieListPage from '@/pages/MovieListPage';
import MovieDetailPage from '@/pages/MovieDetailPage';
import StatusMessage from '@/components/StatusMessage';
import MovieListSkeleton from '@/components/MovieListSkeleton';
// Custom Hook
import { useMoviesAndReviews } from '@/hooks/useMoviesAndReviews';
import { useLikedMovies } from '@/hooks/useLikedMovies';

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
        retry,
    } = useMoviesAndReviews();
    const { likedIds, toggleLiked } = useLikedMovies();
    const [viewMode, setViewMode] = useState<ViewMode>('list');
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

    // 상세 페이지로 이동
    const goToDetail = (id: number) => {
        setSelectedMovieId(id);
        setViewMode('detail');
        window.scrollTo({ top: 0 }); // 새 영화 상세는 맨 위부터 보이도록
    };

    // 현재 상태에 맞는 화면 (위에서부터 순서대로 확인)
    const renderContent = () => {
        // 상세 페이지
        if (viewMode === 'detail') {
            if (!selectedMovie) {
                return (
                    <StatusMessage
                        type='notFound'
                        title='선택한 영화를 찾을 수 없습니다'
                        description='삭제되었거나 존재하지 않는 영화예요.'
                        actionLabel='목록으로 돌아가기'
                        onAction={() => goToList(showLikedOnly)}
                    />
                );
            }

            return (
                <MovieDetailPage
                    selectedMovie={selectedMovie}
                    reviewCount={reviewCount}
                    averageRating={averageRating}
                    selectedMovieReviews={selectedMovieReviews}
                    recommendedMovies={recommendedMovies}
                    onGo={() => goToList(showLikedOnly)}
                    onSelectMovie={goToDetail}
                    likedIds={likedIds}
                    toggleLiked={toggleLiked}
                />
            );
        }

        // 목록 페이지
        if (status === 'loading') {
            return <MovieListSkeleton />;
        }

        if (status === 'error') {
            return (
                <StatusMessage
                    type='error'
                    title='영화를 불러오지 못했습니다'
                    description='네트워크 상태를 확인한 뒤 다시 시도해 주세요.'
                    actionLabel='다시 시도'
                    onAction={retry}
                />
            );
        }

        if (movies.length === 0) {
            return (
                <StatusMessage
                    type='empty'
                    title='등록된 영화가 없습니다'
                    description='새로운 영화가 곧 업데이트될 예정이에요.'
                />
            );
        }

        if (showLikedOnly && visibleMovies.length === 0) {
            return (
                <StatusMessage
                    type='liked'
                    title='찜한 영화가 없습니다'
                    description='마음에 드는 영화의 하트를 눌러 찜해 보세요.'
                    actionLabel='영화 둘러보기'
                    onAction={() => goToList(false)}
                />
            );
        }

        return (
            <MovieListPage
                movies={visibleMovies}
                reviews={reviews}
                onGo={goToDetail}
                likedIds={likedIds}
                toggleLiked={toggleLiked}
            />
        );
    };

    return (
        <div className='flex flex-col min-h-screen bg-stone-100 text-gray-200 tracking-tight'>
            <Header
                onGo={() => goToList(false)}
                onGoLiked={() => goToList(true)}
                likedCount={likedIds.length}
                showLikedOnly={viewMode === 'list' && showLikedOnly}
            />
            <main className='flex-1 px-6 pt-10 pb-20 bg-[#1c2541]'>
                <div className='mx-auto max-w-5xl'>{renderContent()}</div>
            </main>
            <Footer />
        </div>
    );
}

export default App;
