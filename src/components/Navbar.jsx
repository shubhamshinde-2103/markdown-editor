function Navbar({markdown,setMarkdown,wordCount, characterCount}){
    return (
        <nav className="bg-slate-600 text-white p-4 font-bold text-2xl flex justify-between items-center ">
            <h1>Markdown Editor</h1>
            <button className="bg-red-700 px-4 py-2 rounded-sm"
                onClick={()=> setMarkdown("")}
            >Clear</button>
            <button className="bg-red-700 px-4 py-2 rounded-sm"
                onClick={()=> navigator.clipboard.writeText(markdown)}
            >Copy</button>
            <div className="flex gap-4 text-sm font-medium">
                <span>Words:{wordCount}</span>
                <span>Characters:{characterCount}</span>
            </div>
        </nav>
    )
}

export default Navbar