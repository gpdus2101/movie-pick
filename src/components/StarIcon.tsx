const STAR_PATH =
    'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';
const LEFT_HALF_PATH = 'M12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z';

export type StarType = 'full' | 'half' | 'empty';

interface StarIconProps {
    type?: StarType;
    size?: number;
}

// 별 아이콘: full이면 노란 별, empty면 회색 별, half면 왼쪽 절반만 노란 별
export default function StarIcon({ type = 'full', size = 16 }: StarIconProps) {
    return (
        <svg viewBox='0 0 24 24' width={size} height={size} aria-hidden='true'>
            <path
                d={STAR_PATH}
                className={
                    type === 'full' ? 'fill-amber-400' : 'fill-slate-500'
                }
            />
            {type === 'half' && (
                <path d={LEFT_HALF_PATH} className='fill-amber-400' />
            )}
        </svg>
    );
}
