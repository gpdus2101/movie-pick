// 영화 목록을 불러오는 동안 보여줄 자리 표시 화면
export default function MovieListSkeleton({ count = 8 }: { count?: number }) {
    return (
        <section aria-busy='true'>
            <span className='sr-only'>영화 목록을 불러오는 중입니다</span>

            {/* 검색창, 장르 탭 자리 */}
            <div className='flex flex-col gap-3 mb-5 animate-pulse'>
                <div className='w-full sm:w-100 h-12.5 rounded-xl bg-slate-700/70' />
                <div className='flex gap-2 sm:gap-3 pb-2'>
                    {Array.from({ length: 6 }, (_, i) => (
                        <div
                            key={i}
                            className='w-16 h-8 rounded-2xl bg-slate-700/70'
                        />
                    ))}
                </div>
            </div>

            {/* 카드 자리 (MovieCard와 같은 레이아웃) */}
            <ul className='flex flex-wrap flex-col sm:flex-row gap-4 sm:gap-6'>
                {Array.from({ length: count }, (_, i) => (
                    <li
                        key={i}
                        className='sm:flex-[0_0_calc((100%-1.5rem)/2)] lg:flex-[0_0_calc((100%-4.5rem)/4)] rounded-2xl overflow-hidden bg-slate-700/40 animate-pulse'>
                        <div className='h-40 sm:h-35' />
                        <div className='bg-slate-700/90 px-5 py-4'>
                            <div className='h-5 w-3/4 rounded bg-slate-600' />
                            <div className='mt-2 h-4 w-1/2 rounded bg-slate-600' />
                            <div className='flex justify-between mt-5'>
                                <div className='h-5 w-12 rounded bg-slate-600' />
                                <div className='h-5 w-5 rounded-full bg-slate-600' />
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
