import { marked } from "marked"
import DOMPurify from "dompurify"
function Preview({markdown}){
    const html = marked(markdown)
    const cleanHTML = DOMPurify.sanitize(html)
    return(
        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm min-w-0">
            <h2 className="text-xl font-bold text-slate-800 mb-4 tracking-wide">Preview</h2>

            <div className="prose max-w-none" dangerouslySetInnerHTML={{__html:cleanHTML}} />
        </div>
      
    )
}
export default Preview