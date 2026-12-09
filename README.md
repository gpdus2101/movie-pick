## 프로젝트 폴더 구조

```text
movie-pick/
├── public/
│   └── images/              # 영화 포스터 및 이미지
│
├── server/
│   └── api/
│       └── movies.json      # 영화 및 리뷰 데이터
│
├── src/
│   ├── api/
│   │   └── movies.ts        # 서버 데이터 요청 함수
│   │
│   ├── assets/              # 프로젝트 에셋
│   │
│   ├── components/          # 공통 컴포넌트
│   │
│   ├── types/
│   │   └── index.ts         # TypeScript 타입 정의
│   │
│   ├── utils/
│   │   └── movieUtils.ts    # 영화 및 리뷰 데이터 가공 함수
│   │
│   ├── App.tsx              # 데이터 요청 및 상태 관리
│   ├── main.tsx
│   └── index.css
│
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts           # Vite 개발 서버 및 Proxy 설정
```

### 주요 폴더 및 파일 역할

| 경로                     | 역할                               |
| ------------------------ | ---------------------------------- |
| `server/api/movies.json` | 영화, 리뷰 및 관련 데이터 관리     |
| `src/api/`               | 서버 API 요청 함수 관리            |
| `src/types/`             | TypeScript 타입 정의               |
| `src/utils/`             | 데이터 가공 및 유틸리티 함수 관리  |
| `src/components/`        | 재사용 가능한 컴포넌트 관리        |
| `src/App.tsx`            | 서버 데이터 요청 실행 및 상태 관리 |
| `vite.config.ts`         | 개발 서버 및 Proxy 설정            |

### movies.json 데이터 구성

`server/api/movies.json`에서 영화 및 리뷰 데이터를 관리한다.

| 데이터                | 주요 필드                                                                                                      | 설명                                 |
| --------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `movies`              | `id`, `title`, `genre`, `rating`, `status`, `releaseDate`, `runningTime`, `plot`, `poster`, `director`, `cast` | 영화 기본 정보 및 출연진             |
| `movies[].cast`       | `id`, `name`, `role`, `profileImage`                                                                           | 출연 배우 정보                       |
| `reviews`             | `id`, `movieId`, `reviewer`, `rating`, `content`, `createdAt`                                                  | 영화별 리뷰 정보                     |
| `mainMovieId`         | -                                                                                                              | 메인 화면에 표시할 영화의 ID         |
| `recommendedMovieIds` | -                                                                                                              | 추천 영화 목록에 표시할 영화 ID 배열 |

- 영화 데이터: 영화 4편의 기본 정보와 출연진 정보
- 리뷰 데이터: 영화 ID를 기준으로 연결되는 리뷰 정보
- 메인 영화: `mainMovieId`를 통해 메인 영화 지정
- 추천 영화: `recommendedMovieIds`를 통해 추천 영화 지정

### 서버 실행

- React 개발 서버: `npm run dev`
- Python 서버: `python -m http.server 8000`

### Proxy 설정

Vite 개발 서버에서 `/api` 경로로 요청하면 Python 서버로 전달한다.

```ts
server: {
    proxy: {
        '/api': {
            target: 'http://127.0.0.1:8000',
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api/, '/server/api'),
        },
    },
},
```

### 데이터 요청

React에서 데이터 요청 시 다음 경로를 사용한다.

```ts
fetch('/api/movies.json');
```

브라우저의 요청 경로 `/api/movies.json`은 Proxy의 `rewrite`를 거쳐 Python 서버에 `/server/api/movies.json`으로 전달된다.

실제 JSON 파일 위치는 `server/api/movies.json`이다.
