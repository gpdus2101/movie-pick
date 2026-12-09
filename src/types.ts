// 불러오기 상태
export type LoadStatus = 'loading' | 'success' | 'error';

// 현재 보이는 화면
export type viewMode = 'list' | 'detail';

// 영화 장르
export type Genre =
    | 'SF'
    | '드라마'
    | '스릴러'
    | '액션'
    | '코미디'
    | '로맨스'
    | '공포'
    | '판타지'
    | '애니메이션'
    | '다큐멘터리';

// 영화 관람 등급
export type AgeRating = 'ALL' | '12' | '15' | '19';

// 영화 상영 상태
export type ShowStatus = '상영 예정' | '상영 중' | '상영 종료';

// 영화 정보
export type Movie = {
    id: number;
    title: string;
    genre: Genre;
    rating: AgeRating;
    status: ShowStatus;
    releaseDate: string; // YYYY-MM-DD
    runningTime: number;
    plot: string;
    poster: string;
    director: string;
    cast: CastMember[];
};

// 출연진 정보
export type CastMember = {
    id: number;
    name: string;
    role: string;
    profileImage: string;
};

// 관람객 리뷰 정보
export type Review = {
    id: number;
    movieId: number;
    reviewer: string;
    rating: number;
    content: string;
    createdAt: string; // YYYY-MM-DDTHH:mm:ss
};

// 리뷰 작성 폼
export type ReviewInput = {
    nickname: string;
    rating: number;
    cotent: string;
};
