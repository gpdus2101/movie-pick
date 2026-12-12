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
