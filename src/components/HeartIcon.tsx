const HEART_PATH =
    'M12 21s-7.5-4.6-9.6-9.3C.9 8.3 2.9 4.5 6.6 4.1c2.1-.2 4 .9 5.4 2.7 1.4-1.8 3.3-2.9 5.4-2.7 3.7.4 5.7 4.2 4.2 7.6C19.5 16.4 12 21 12 21z';

interface HeartIconProps {
    filled: boolean;
    size?: number;
}

// 찜 아이콘: filled면 빨간 하트, 아니면 회색 테두리 하트
export default function HeartIcon({ filled, size = 20 }: HeartIconProps) {
    return (
        <svg viewBox='0 0 24 24' width={size} height={size} aria-hidden='true'>
            <path
                d={HEART_PATH}
                strokeWidth={1.8}
                strokeLinejoin='round'
                className={
                    filled
                        ? 'fill-red-500 stroke-red-500'
                        : 'fill-none stroke-slate-400'
                }
            />
        </svg>
    );
}
