import StarIcon, { type StarType } from '@/components/StarIcon';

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
