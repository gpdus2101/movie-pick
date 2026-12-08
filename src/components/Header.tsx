export default function Header() {
    return (
        <header className='px-6 py-5 bg-[#0B132B] text-[rgba(255,255,255,0.8)]'>
            <div className='mx-auto max-w-5xl flex items-center justify-between'>
                <h1 className='text-2xl font-bold text-[#5BC0BE]'>
                    MOVIE PICK
                </h1>
                <nav>
                    <ul className='flex items-center gap-2'>
                        <li>
                            <a href='#movieInfo'>소개</a>
                        </li>
                        <li>
                            <a href='#castList'>출연진</a>
                        </li>
                        <li>
                            <a href='#reviews'>리뷰</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
