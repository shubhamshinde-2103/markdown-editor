import { marked } from "marked"
import DOMPurify from "dompurify"
function Preview({markdown}){
    const html = marked(markdown)
    const cleanHTML = DOMPurify.sanitize(html)
    return(
        <div className="p-4 bg-white border rounded-sm">
            <h2 className="font-semibold text-black text-xl mb-4">Preview</h2>

            <div className="prose max-w-none" dangerouslySetInnerHTML={{__html:cleanHTML}} />
        </div>
      
    )
}
export default Preview