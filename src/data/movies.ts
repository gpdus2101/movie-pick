import type { Movie, Review } from '@/lib/types';

// 영화 4편 → server/api/movies.json으로 이관
export const movies: Movie[] = [
    {
        id: 1,
        title: '인셉션',
        genre: 'SF',
        rating: '12',
        status: '상영 예정',
        releaseDate: '2010-07-21',
        runningTime: 148,
        plot: '타인의 꿈에 들어가 생각을 훔치는 특수 보안요원 코브. 그를 이용해 라이벌 기업의 정보를 빼내고자 하는 사이토는 코브에게 생각을 훔치는 것이 아닌, 생각을 심는 ‘인셉션’ 작전을 제안한다.\n성공 조건으로 국제적인 수배자가 되어있는 코브의 신분을 바꿔주겠다는 거부할 수 없는 제안을 하고, 사랑하는 아이들에게 돌아가기 위해 그 제안을 받아들인다. 최강의 팀을 구성, 표적인 피셔에게 접근해서 ‘인셉션’ 작전을 실행하지만 예기치 못한 사건들과 마주하게 되는데…\n\n꿈 VS 현실\n시간, 규칙, 타이밍 모든 것이 완벽해야만 하는, 단 한 번도 성공한 적 없는 ‘인셉션’ 작전이 시작된다!',
        poster: 'images/inception.webp',
        director: '크리스토퍼 놀란',
        cast: [
            {
                id: 1,
                name: '레오나르도 디카프리오',
                role: '돔 코브',
                profileImage:
                    'https://search.pstatic.net/common?type=b&size=3000&quality=100&direct=true&src=http%3A%2F%2Fsstatic.naver.net%2Fpeople%2F102%2F202112021113523241.jpg',
            },
            {
                id: 2,
                name: '와타나베 켄',
                role: '사이토',
                profileImage:
                    'https://search.pstatic.net/common?type=b&size=3000&quality=100&direct=true&src=http%3A%2F%2Fsstatic.naver.net%2Fpeople%2F60%2F202102241518257981.png',
            },
            {
                id: 3,
                name: '조셉 고든 레빗',
                role: '아서',
                profileImage:
                    'https://search.pstatic.net/common?type=b&size=3000&quality=100&direct=true&src=http%3A%2F%2Fsstatic.naver.net%2Fpeople%2F156%2F201209211643402761.jpg',
            },
        ],
    },
    {
        id: 2,
        title: '인터스텔라',
        genre: 'SF',
        rating: '12',
        status: '상영 종료',
        releaseDate: '2014-11-06',
        runningTime: 169,
        plot: `세계 각국의 정부와 경제가 무너지고 전 세계적인 식량 부족으로 인류의 생존이 위협받는 미래.

전직 NASA 파일럿 쿠퍼는 우연히 발견한 비밀 연구 시설에서 인류를 구하기 위한 우주 탐사 계획을 알게 된다.

사랑하는 가족을 뒤로한 채 인류의 새로운 터전을 찾기 위해 우주로 떠난 쿠퍼와 탐사팀. 그들은 웜홀을 통과해 새로운 행성을 찾아 나서지만, 예상치 못한 시간의 흐름과 선택의 순간들을 마주하게 된다.

인류의 미래를 위한 여정, 그리고 가족을 향한 사랑이 시작된다.`,
        poster: 'images/interstellar.webp',
        director: '크리스토퍼 놀란',
        cast: [
            {
                id: 1,
                name: '매튜 맥커너히',
                role: '쿠퍼',
                profileImage: '',
            },
            {
                id: 2,
                name: '앤 해서웨이',
                role: '아멜리아 브랜드',
                profileImage: '',
            },
            {
                id: 3,
                name: '제시카 차스테인',
                role: '머피',
                profileImage: '',
            },
        ],
    },
    {
        id: 3,
        title: '다크 나이트',
        genre: '액션',
        rating: '15',
        status: '상영 종료',
        releaseDate: '2008-08-06',
        runningTime: 152,
        plot: `범죄와 부패로 가득한 고담시를 지키기 위해 배트맨은 짐 고든 형사, 하비 덴트 검사와 함께 범죄 조직을 소탕하기 시작한다.

그러던 어느 날, 도시 전체를 혼란에 빠뜨리는 정체불명의 악당 조커가 등장한다. 조커는 배트맨의 정체를 밝히고 고담시의 질서를 무너뜨리기 위해 끔찍한 범죄를 저지르며 사람들을 시험에 빠뜨린다.

도시를 구하기 위한 배트맨과 모든 것을 파괴하려는 조커의 대결이 시작된다.`,
        poster: 'images/dark-knight.jpeg',
        director: '크리스토퍼 놀란',
        cast: [
            {
                id: 1,
                name: '크리스찬 베일',
                role: '브루스 웨인 / 배트맨',
                profileImage: '',
            },
            {
                id: 2,
                name: '히스 레저',
                role: '조커',
                profileImage: '',
            },
            {
                id: 3,
                name: '에런 에크하트',
                role: '하비 덴트',
                profileImage: '',
            },
        ],
    },
    {
        id: 4,
        title: '기생충',
        genre: '드라마',
        rating: '15',
        status: '상영 종료',
        releaseDate: '2019-05-30',
        runningTime: 131,
        plot: `전원 백수로 살아가며 희망 없는 나날을 보내던 기택 가족.

장남 기우는 친구의 소개로 부유한 박 사장 가족의 과외 선생님이 되고, 이를 계기로 가족 모두가 하나씩 박 사장 가족의 집에 발을 들이게 된다.

서로 다른 두 가족의 만남은 예상치 못한 사건으로 이어지고, 걷잡을 수 없는 상황 속에서 숨겨진 비밀들이 하나둘 드러나기 시작한다.

전혀 다른 두 세계가 마주하면서 벌어지는 예측할 수 없는 이야기.`,
        poster: 'images/parasite.jpeg',
        director: '봉준호',
        cast: [
            {
                id: 1,
                name: '송강호',
                role: '김기택',
                profileImage: '',
            },
            {
                id: 2,
                name: '최우식',
                role: '김기우',
                profileImage: '',
            },
            {
                id: 3,
                name: '박소담',
                role: '김기정',
                profileImage: '',
            },
        ],
    },
];

// 메인 영화 id  → server/api/movies.json으로 이관
export const mainMovieId = 1;

// 추천 영화 id  → server/api/movies.json으로 이관
export const recommendedMovieIds = [2, 3, 4];

// 메인 영화 추출 로직 → utils/movieUtils.ts로 분리
export const mainMovie = movies.find((movie) => movie.id === mainMovieId);

// 추천 영화 추출 로직 → utils/movieUtils.ts로 분리
export const recommendedMovies = movies.filter((movie) =>
    recommendedMovieIds.includes(movie.id)
);

// 영화 리뷰 목록  → server/api/movies.json으로 이관
export const reviews: Review[] = [
    {
        id: 1,
        movieId: 1,
        reviewer: '김칸트',
        rating: 5.0,
        content: '인생 영화 😍😍😍',
        createdAt: '2026-12-08T12:06:00', // YYYY-MM-DDTHH:mm:ss
    },
    {
        id: 2,
        movieId: 1,
        reviewer: '이칸트',
        rating: 4.0,
        content:
            '내 꿈도 설명하기 힘든데 크리스토퍼 놀란은 남의 꿈을 분석한다.',
        createdAt: '2026-12-06T12:10:00', // YYYY-MM-DDTHH:mm:ss
    },
    {
        id: 3,
        movieId: 1,
        reviewer: '박칸트',
        rating: 4.5,
        content: '몇 번을 봐도 질리지 않는 최고의 영화',
        createdAt: '2026-12-01T15:30:00', // YYYY-MM-DDTHH:mm:ss
    },
];

// 메인 영화 리뷰 추출 로직 → utils/movieUtils.ts로 분리
export const mainReviews = reviews.filter(
    (review) => review.movieId === mainMovieId
);

// 메인 영화 리뷰 개수 계산 로직 → utils/movieUtils.ts로 분리
export const reviewCount = mainReviews.length;

// 메인 영화 리뷰 평점 계산 로직 → utils/movieUtils.ts로 분리
export const averageRating =
    reviewCount > 0
        ? mainReviews.reduce((sum, review) => sum + review.rating, 0) /
          reviewCount
        : 0;
