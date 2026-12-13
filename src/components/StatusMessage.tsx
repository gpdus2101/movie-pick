import HeartIcon from '@/components/HeartIcon';

type StatusType = 'error' | 'empty' | 'liked' | 'notFound';

interface StatusMessageProps {
    type: StatusType;
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
}

// 상태별 아이콘 (24x24 기준 선 아이콘)
function StatusIcon({ type }: { type: StatusType }) {
    if (type === 'liked') {
        return <HeartIcon filled={false} size={40} />;
    }

    const paths: Record<Exclude<StatusType, 'liked'>, string> = {
        // 느낌표가 들어간 원
        error: 'M12 8v5m0 3h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
        // 필름(영화) 모양
        empty: 'M4 5h16v14H4zM4 9h16M4 15h16M8 5v4m4-4v4m4-4v4M8 15v4m4-4v4m4-4v4',
        // 돋보기
        notFound: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm9 3-4.35-4.35',
    };

    return (
        <svg
            viewBox='0 0 24 24'
            width={40}
            height={40}
            aria-hidden='true'
            className={`fill-none stroke-2 ${type === 'error' ? 'stroke-red-400' : 'stroke-slate-400'}`}
            strokeLinecap='round'
            strokeLinejoin='round'>
            <path d={paths[type]} />
        </svg>
    );
}

// 로딩 실패, 빈 목록 등 안내 화면
export default function StatusMessage({
    type,
    title,
    description,
    actionLabel,
    onAction,
}: StatusMessageProps) {
    return (
        <div className='flex flex-col items-center justify-center text-center py-24 px-6 rounded-2xl border border-dashed border-slate-600 bg-slate-800/40'>
            <div
                className={`flex items-center justify-center w-20 h-20 mb-5 rounded-full ${
                    type === 'error' ? 'bg-red-900/40' : 'bg-slate-700/60'
                }`}>
                <StatusIcon type={type} />
            </div>
            <p className='text-xl font-semibold text-gray-100'>{title}</p>
            {description && (
                <p className='mt-2 text-gray-400'>{description}</p>
            )}
            {actionLabel && onAction && (
                <button
                    type='button'
                    className='mt-6 px-5 py-2.5 rounded-xl bg-(--color-400) text-stone-800 font-semibold cursor-pointer transition duration-300 ease-in-out hover:brightness-110'
                    onClick={onAction}>
                    {actionLabel}
                </button>
            )}
        </div>
    );
}
