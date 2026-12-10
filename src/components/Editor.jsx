import { useRef } from "react"
function Editor({markdown,setMarkdown}){
    const textareaRef = useRef(null);

    const handleBold = () =>{
        const textarea = textareaRef.current
        const start = textarea.selectionStart
        const end = textarea.selectionEnd

        const selectedText = markdown.substring(start,end);

        const boldText = `**${selectedText}**`;
        const beforeText = markdown.slice(0,start)
        const afterText = markdown.slice(end)

        const updatedText = beforeText + boldText + afterText
        setMarkdown(updatedText);
    }

    const handleItalic = () =>{
        const textarea = textareaRef.current
        const start = textarea.selectionStart
        const end = textarea.selectionEnd

        const selectedText = markdown.substring(start,end);

        const italicText = `*${selectedText}*`;
        const beforeText = markdown.slice(0,start)
        const afterText = markdown.slice(end)

        const updatedText = beforeText + italicText + afterText
        setMarkdown(updatedText);
    }

    const handleHeading = (level) =>{
        const textarea = textareaRef.current
        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        const selectedText = markdown.substring(start,end);

        const headingText = `${"#".repeat(level)} ${selectedText}`;
        const beforeText = markdown.slice(0,start)
        const afterText = markdown.slice(end)

        const updatedText = beforeText + headingText + afterText
        setMarkdown(updatedText);

    }

    const handleBulletList = () =>{
        const textarea = textareaRef.current
        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        const selectedText = markdown.substring(start,end);

        const lines = selectedText.split("\n")

        const bulletLines = lines.map((line)=>{
            return "- " + line
        })
        const bulletText = bulletLines.join("\n")

        const beforeText = markdown.slice(0,start)
        const afterText = markdown.slice(end)

        const updatedText = beforeText + bulletText + afterText
        setMarkdown(updatedText);

    }

    const handleNumberList = () =>{
        const textarea = textareaRef.current
        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        const selectedText = markdown.substring(start,end);

        const lines = selectedText.split('\n')

        const numberedLines = lines.map((line,index)=>{
            return index+1 +". " + line
        })
        const numberedText = numberedLines.join("\n")
         const beforeText = markdown.slice(0,start)
        const afterText = markdown.slice(end)

        const updatedText = beforeText + numberedText + afterText
        setMarkdown(updatedText); 
        
    }

    const handleLink = ()=>{
         const textarea = textareaRef.current
        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        const selectedText = markdown.substring(start,end);

        const url = prompt("Enter URL:");

        if(!url){
            return;
        }

        const linkText = `[${selectedText}](${url.trim()})`;

        const beforeText = markdown.slice(0,start)
        const afterText = markdown.slice(end)

        const updatedText = beforeText + linkText + afterText
        setMarkdown(updatedText)
    }

    const handleCode = () =>{
        const textarea = textareaRef.current
        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        const selectedText = markdown.substring(start,end);

        const codeText = "`" + selectedText + "`";

        const beforeText = markdown.slice(0,start)
        const afterText = markdown.slice(end)

        const updatedText = beforeText + codeText + afterText
        setMarkdown(updatedText)
    }

    return (
        <div className="p-4  bg-white border border-slate-200 rounded-sm min-w-0">
            <h2 className="text-xl font-bold text-slate-800 mb-4 tracking-wide">Markdown Input</h2>
            <div className="flex flex-wrap gap-2 mb-4">
            <button className="bg-slate-100 hover:bg-blue-100 text-slate-700 px-3 py-2 rounded-sm text-sm font-medium transition-colors " onClick={handleBold}>Bold</button>
            <button className="bg-slate-100 hover:bg-blue-100 text-slate-700 px-3 py-2 rounded-sm text-sm font-medium transition-colors" onClick={handleItalic}>Italic</button>
            <button className="bg-slate-100 hover:bg-blue-100 text-slate-700 px-3 py-2 rounded-sm text-sm font-medium transition-colors " onClick={()=>{handleHeading(1)}}>Heading 1</button>
            <button className="bg-slate-100 hover:bg-blue-100 text-slate-700 px-3 py-2 rounded-sm text-sm font-medium transition-colors" onClick={()=>{handleHeading(2)}}>Heading 2</button>
            <button className="bg-slate-100 hover:bg-blue-100 text-slate-700 px-3 py-2 rounded-sm text-sm font-medium transition-colors" onClick={()=>{handleHeading(3)}}>Heading 3</button>
            <button className="bg-slate-100 hover:bg-blue-100 text-slate-700 px-3 py-2 rounded-sm text-sm font-medium transition-colors" onClick={handleBulletList}>Bullet List</button>
            <button className="bg-slate-100 hover:bg-blue-100 text-slate-700 px-3 py-2 rounded-sm text-sm font-medium transition-colors" onClick={handleNumberList}>Number List</button>
            <button className="bg-slate-100 hover:bg-blue-100 text-slate-700 px-3 py-2 rounded-sm text-sm font-medium transition-colors" onClick={handleLink}>Handle Link</button>
            <button className="bg-slate-100 hover:bg-blue-100 text-slate-700 px-3 py-2 rounded-sm text-sm font-medium transition-colors" onClick={handleCode}>Handle Code</button>
            </div>
           <textarea
             name="markdown"
             className="bg-white w-full h-64 border rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none transition"
             placeholder="Write Something..."
             value={markdown}
             onChange={(event) => setMarkdown(event.target.value)}
             ref={textareaRef}
         />
           
        </div>
    )
}
export default Editor 