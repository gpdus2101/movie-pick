import { useState } from 'react';

interface PosterImageProps {
    src: string;
    alt: string;
    className?: string;
}

// 포스터 이미지: 주소가 없거나 불러오지 못하면 회색 배경 + 🎬 표시
export default function PosterImage({
    src,
    alt,
    className = '',
}: PosterImageProps) {
    // 불러오기에 실패한 주소 (다른 영화로 바뀌면 자동으로 다시 시도)
    const [failedSrc, setFailedSrc] = useState<string | null>(null);
    const hasPoster = src !== '' && failedSrc !== src;

    if (!hasPoster) {
        return (
            <div
                className={`flex items-center justify-center bg-slate-600 ${className}`}
                role='img'
                aria-label={`${alt} 포스터 없음`}>
                <span className='text-5xl opacity-70' aria-hidden='true'>
                    🎬
                </span>
            </div>
        );
    }

    return (
        <img
            className={`object-cover ${className}`}
            src={src}
            alt={alt}
            onError={() => setFailedSrc(src)}
        />
    );
}
