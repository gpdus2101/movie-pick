import type { Review } from '@/lib/types';
import StarRating from '@/components/StarRating';

interface ReviewListProps {
    reviews: Review[];
}

export default function ReviewList({ reviews }: ReviewListProps) {
    return (
        // TODO: 방금 등록한 리뷰 active 효과
        // TODO: 리뷰 등록 form
        // 등록 즉시 평균 평점(4.5)과 리뷰 개수(4개)가 바뀌어야 함
        <section id='reviews' className='mt-10'>
            <p className='text-2xl font-medium pb-3'>관객 리뷰</p>
            <ul className='flex flex-col sm:flex-row gap-4 sm:gap-6 overflow-hidden overflow-x-auto'>
                {reviews.map((item) => (
                    <li
                        key={item.id}
                        className='sm:flex-[0_0_calc((100%-3rem)/3)] flex-col bg-slate-700 pb-3 rounded-2xl overflow-hidden shadow-lg p-5 cursor-pointer transition duration-300 ease-in-out hover:bg-slate-600'>
                        <div className='flex items-center gap-1.5'>
                            <p className='text-gray-400'>
                                {item.reviewer.slice(0, 1)}
                                {'*'.repeat(item.reviewer.length - 2)}
                                {item.reviewer.slice(-1)}
                            </p>
                            <StarRating rating={item.rating} />
                        </div>
                        <div className='my-2 min-w-0 max-w-full min-h-[3em] line-clamp-2 text-ellipsis overflow-hidden wrap-break-word'>
                            {item.content}
                        </div>
                        <div className='text-gray-400 text-sm text-right'>
                            {item.createdAt.split('T')[0]}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
