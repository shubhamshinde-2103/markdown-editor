import { useState,useEffect } from 'react'
import Navbar from './components/Navbar'
import Editor from './components/Editor'
import Preview from './components/Preview'
import backgroundImages from "./assets/blob-scatter-haikei.png"

function App() {
  const [markdown,setMarkdown]=useState(localStorage.getItem("markdown") || "")

   useEffect(() => {
      localStorage.setItem("markdown",markdown)
  }, [markdown])

  const wordCount = markdown.trim() === "" ? 0 : markdown.trim().split(/\s+/).length
  const characterCount = markdown.length;
  return (
    <div 
       style={{
        backgroundImage : `url(${backgroundImages})`,
        backgroundSize:"cover",
        backgroundPosition:"center",
        backgroundAttachment:"fixed",
        minHeight:"100vh"
       }} >
    <Navbar markdown={markdown} setMarkdown={setMarkdown} wordCount={wordCount} characterCount={characterCount}/>
   <div className='grid md:grid-cols-2 gap-4 p-4 min-w-0'>
    
    <Editor markdown={markdown} setMarkdown={setMarkdown}/>
    <Preview markdown={markdown} />
    </div>
    </div>
  )
}

export default App

