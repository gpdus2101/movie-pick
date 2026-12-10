import type { Review } from '@/lib/types';

// 리뷰 평점 계산
export function calAverageRating(reviews: Review[]): number {
    return reviews.length > 0
        ? reviews.reduce((sum, review) => sum + review.rating, 0) /
              reviews.length
        : 0;
}
