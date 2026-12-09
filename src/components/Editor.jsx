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
    return (
        <div className="p-4  bg-white border rounded-sm">
            <h2 className="text-black font-semibold text-xl mb-4">Markdown Input</h2>
            <button onClick={handleBold}>Bold</button>
            <button onClick={handleItalic}>Italic</button>
            <button onClick={()=>{handleHeading(1)}}>Heading 1</button>
            <button onClick={()=>{handleHeading(2)}}>Heading 2</button>
            <button onClick={()=>{handleHeading(3)}}>Heading 3</button>
            <button onClick={handleBulletList}>Bullet List</button>
            <button onClick={handleNumberList}>Number List</button>
            <textarea className="bg-white w-full h-64 border rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none transition" placeholder="  Write Something..." 
                value={markdown}
                onChange={(event) => setMarkdown(event.target.value)}
                ref={textareaRef}
            />
           
        </div>
    )
}
export default Editor 