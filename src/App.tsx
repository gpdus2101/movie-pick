function App() {
    return (
        <div>
            <header></header>
            <main>
                <section className='flex'>
                    <div>
                        <span className='movie-title'>영화 제목 입니다.</span>
                    </div>
                    <div>
                        <span className='badge'></span>
                        <span className='badge'></span>
                        <p className='movie-title'>영화 제목 입니다.</p>
                        <ul>
                            <li>2026</li>
                            <li>SF</li>
                            <li>2시간 8분</li>
                        </ul>
                        <p>
                            감독<span>홍길동</span>
                        </p>

                        <div className='star-score'>
                            <div>
                                ⭐<span>4.3</span>/5
                            </div>
                            <div>(리뷰 3개)</div>
                        </div>
                    </div>
                </section>
                <section>
                    <p className='sec-tit'>줄거리</p>
                    <div>
                        줄거리 입니다. 줄거리 입니다. 줄거리 입니다. 줄거리
                        입니다. 줄거리 입니다. 줄거리 입니다. 줄거리 입니다.
                        줄거리 입니다. 줄거리 입니다. 줄거리 입니다. 줄거리
                        입니다. 줄거리 입니다. 줄거리 입니다. 줄거리 입니다.
                        줄거리 입니다. 줄거리 입니다. 줄거리 입니다. 줄거리
                        입니다. 줄거리 입니다. 줄거리 입니다. 줄거리 입니다.
                        줄거리 입니다. 줄거리 입니다. 줄거리 입니다. 줄거리
                        입니다. 줄거리 입니다. 줄거리 입니다. 줄거리 입니다.
                        줄거리 입니다. 줄거리 입니다. 줄거리 입니다. 줄거리
                        입니다. 줄거리 입니다. 줄거리 입니다. 줄거리 입니다.
                        줄거리 입니다. 줄거리 입니다. 줄거리 입니다. 줄거리
                        입니다. 줄거리 입니다.
                    </div>
                </section>
                <section>
                    <p className='sec-tit'>출연진</p>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                </section>
                <section>
                    <p className='sec-tit'>관객 리뷰</p>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                </section>
                <section>
                    <p className='sec-tit'>함께 보면 좋은 영화</p>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                </section>
            </main>
            <footer></footer>
        </div>
    );
}

export default App;
