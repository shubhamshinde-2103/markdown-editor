
function Editor({markdown,setMarkdown}){
    
    return (
        <div className="p-4">
            <h2 className="text-black font-semibold text-xl">Markdown Input</h2>
            <textarea className="bg-white w-full h-64 border rounded-sm px-2 py-2" placeholder="  Write Something..." 
                value={markdown}
                onChange={(event) => setMarkdown(event.target.value)}
            />
           
        </div>
    )
}
export default Editor 