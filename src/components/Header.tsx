type HeaderProps = {
    onGo: () => void;
    likedIds: string[];
};
export default function Header({ onGo, likedIds }: HeaderProps) {
    return (
        <header className='px-6 py-5 bg-[#0B132B] text-[rgba(255,255,255,0.8)]'>
            <div className='mx-auto max-w-5xl flex items-center justify-between'>
                <h1 className='text-2xl font-bold text-[#5BC0BE]'>
                    MOVIE PICK
                </h1>
                <nav>
                    <ul className='flex items-center gap-2'>
                        <li onClick={() => onGo()}>목록</li>
                        <li>찜({likedIds.length})</li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
