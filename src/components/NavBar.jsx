function NavBar({category, setCategory}) {
  return (
    <header className="flex justify-between items-center p-2 bg-[rgba(12,12,11,0.85)] backdrop-blur-[5px] z-1 border border-b-(--border) py-4 px-10">
        <h1 className="font-serif tracking-[0.5rem] text-3xl text-(--text-color)" id="logo">LUM<span className="text-(--accent)">I</span>NA</h1>
        <nav className="hidden md:flex justify-center items-center gap-10">
            <button 
                className={category==="all"? "text-(--accent) border-b border-(--accent)":"text-(--text-muted) hover:text-(--text-color) relative cursor-pointer after:content-[''] after:w-0 after:absolute after:left-0 after:bottom-0 after:bg-(--accent) after:h-px hover:after:w-full after:transition-[width]"}
                onClick={()=>setCategory("all")}
            >
                ALL
            </button>
            <button 
                className={category==="nature"? "text-(--accent) border-b border-(--accent)":"text-(--text-muted) hover:text-(--text-color) relative cursor-pointer after:content-[''] after:w-0 after:absolute after:left-0 after:bottom-0 after:bg-(--accent) after:h-px hover:after:w-full after:transition-[width]"}
                onClick={()=>setCategory("nature")}
            >
                NATURE
            </button>
            <button 
                className={category==="animal"? "text-(--accent) border-b border-(--accent)":"text-(--text-muted) hover:text-(--text-color) relative cursor-pointer after:content-[''] after:w-0 after:absolute after:left-0 after:bottom-0 after:bg-(--accent) after:h-px hover:after:w-full after:transition-[width]"}
                onClick={()=>setCategory("animal")}
            >
                ANMALS
            </button>
            <button 
                className={category==="car"? "text-(--accent) border-b border-(--accent)":"text-(--text-muted) hover:text-(--text-color) relative cursor-pointer after:content-[''] after:w-0 after:absolute after:left-0 after:bottom-0 after:bg-(--accent) after:h-px hover:after:w-full after:transition-[width]"}
                onClick={()=>setCategory("car")}
            >
                CARS
            </button>
        </nav>
        <button className="sm:flex text-amber-200 md:hidden">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g id="Menu / Menu_Alt_02"> <path id="Vector" d="M11 17H19M5 12H19M11 7H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g> </g></svg>
        </button>
    </header>
  )
}

export default NavBar;
