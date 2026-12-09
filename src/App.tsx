import {
    getMainMovie,
    getRecommendedMovies,
    getMainReviews,
    getReviewCount,
    getAverageRating,
} from '@/utils/movieUtils';

import {
    mainMovie,
    mainReviews,
    reviewCount,
    averageRating,
    recommendedMovies,
} from '@/data/movies';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MovieInfo from '@/components/MovieInfo';
import Synopsis from '@/components/Synopsis';
import CastList from '@/components/CastList';
import ReviewList from '@/components/ReviewList';
import RecommendedMovies from '@/components/RecommendedMovies';

// 서버 데이터 요청 성공 후
// const mainReviews = getMainReviews(reviews, mainMovieId);
// const reviewCount = getReviewCount(mainReviews);
// const averageRating = getAverageRating(mainReviews);

function App() {
    if (!mainMovie) return null;

    return (
        <div className='min-h-screen bg-stone-100 text-gray-200 tracking-tight'>
            <Header />
            <main className='px-6 pt-10 pb-20 bg-[#1c2541]'>
                <div className='mx-auto max-w-5xl'>
                    {/* 메인 영화 */}
                    <MovieInfo
                        movie={mainMovie}
                        reviewCount={reviewCount}
                        averageRating={averageRating}
                    />
                    <Synopsis movie={mainMovie} />
                    <CastList movie={mainMovie} />
                    <ReviewList reviews={mainReviews} />

                    {/* 추천 영화 목록 */}
                    <RecommendedMovies movies={recommendedMovies} />
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default App;
