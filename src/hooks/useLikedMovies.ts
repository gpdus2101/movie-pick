import { useEffect, useState } from 'react';
import { MOVIE_LIKED } from '@/lib/constants';

// 찜한 영화 id 목록 관리 (localStorage에 저장)
export function useLikedMovies() {
    // 처음 렌더링할 때 저장된 찜 목록으로 시작
    const [likedIds, setLikedIds] = useState<number[]>(() => {
        const saved = localStorage.getItem(MOVIE_LIKED);
        return saved ? JSON.parse(saved) : [];
    });

    // 찜 목록이 바뀔 때마다 저장
    useEffect(() => {
        localStorage.setItem(MOVIE_LIKED, JSON.stringify(likedIds));
    }, [likedIds]);

    // 찜 하기 / 해제
    const toggleLiked = (id: number) => {
        setLikedIds((prev) =>
            prev.includes(id)
                ? prev.filter((liked) => liked !== id)
                : [...prev, id]
        );
    };

    return { likedIds, toggleLiked };
}
