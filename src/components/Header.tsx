type HeaderProps = {
    onGo: () => void;
    onGoLiked: () => void;
    likedCount: number;
    showLikedOnly: boolean;
};
export default function Header({
    onGo,
    onGoLiked,
    likedCount,
    showLikedOnly,
}: HeaderProps) {
    const menuClass =
        'cursor-pointer hover:text-(--color-400) transition duration-300 ease-in-out';

    return (
        <header className='px-6 py-5 bg-[#0B132B] text-[rgba(255,255,255,0.8)]'>
            <div className='mx-auto max-w-5xl flex items-center justify-between'>
                <h1 className='cursor-pointer text-2xl font-bold text-[#5BC0BE]' onClick={onGo}>
                    MOVIE PICK
                </h1>
                <nav>
                    <ul className='flex items-center gap-3 text-sm font-bold'>
                        <li
                            className={`${menuClass} ${!showLikedOnly ? 'text-(--color-400)' : ''}`}
                            onClick={onGo}>
                            목록
                        </li>
                        <li
                            className={`${menuClass} ${showLikedOnly ? 'text-(--color-400)' : ''}`}
                            onClick={onGoLiked}>
                            찜
                            <span className='px-2 py-0.5 bg-red-800 rounded-[10px] ml-1 text-xs text-white'>
                                {likedCount}
                            </span>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
