function Navbar({markdown,setMarkdown,wordCount, characterCount}){

    const handleDownload = () =>{

        const blob = new Blob([markdown],{type:"text/markdown"});
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "document.md";
        a.click();
        URL.revokeObjectURL(url);
    } 

    return (
        <nav className="bg-slate-800 text-white p-4 flex flex-col md:justify-between md:items-center gap-4 shadow-md ">
          
            <h1 className="text-2xl font-bold tracking-wide">Markdown Editor</h1>
            <div className="flex flex-wrap gap-2">
            <button className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-sm text-sm font-medium transition-colors"
                onClick={()=> setMarkdown("")}
            >Clear</button>
            <button className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-sm text-sm font-medium transition-colors"
                onClick={()=> navigator.clipboard.writeText(markdown)}
            >Copy</button>
            <button className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-sm text-sm font-medium transition-colors"
                onClick={handleDownload}
            >Download</button>
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-medium">
                <span className="bg-slate-800 px-3 py-2 rounded-sm">Words:{wordCount}</span>
                <span className="bg-slate-800 px-3 py-2 rounded-sm">Characters:{characterCount}</span>
            </div>
        </nav>
    )
}

export default Navbar