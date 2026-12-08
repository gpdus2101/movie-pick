const STAR_PATH =
    'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';
const LEFT_HALF_PATH = 'M12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z';

type StarType = 'full' | 'half' | 'empty';

function StarIcon({ type, size }: { type: StarType; size: number }) {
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

interface StarRatingProps {
    rating: number;
    max?: number;
    size?: number;
}

export default function StarRating({
    rating,
    max = 5,
    size = 16,
}: StarRatingProps) {
    // 0.5 단위로 반올림 (예: 3.3 → 3.5, 3.2 → 3)
    const rounded = Math.min(Math.max(Math.round(rating * 2) / 2, 0), max);
    const full = Math.floor(rounded);
    const half = rounded % 1 !== 0 ? 1 : 0;
    const empty = max - full - half;

    const stars: StarType[] = [
        ...Array<StarType>(full).fill('full'),
        ...Array<StarType>(half).fill('half'),
        ...Array<StarType>(empty).fill('empty'),
    ];

    return (
        <div
            className='flex items-center'
            role='img'
            aria-label={`${max}점 만점에 ${rating}점`}>
            {stars.map((type, i) => (
                <StarIcon key={i} type={type} size={size} />
            ))}
        </div>
    );
}
