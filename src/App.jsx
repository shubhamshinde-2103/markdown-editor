import { useState } from 'react'
import Navbar from './components/Navbar'
import Editor from './components/Editor'
import Preview from './components/Preview'

function App() {
  const [markdown,setMarkdown]=useState("")
  return (
    <div>
    <Navbar />
   <div className='grid grid-cols-2 gap-4 p-4'>
    
    <Editor markdown={markdown} setMarkdown={setMarkdown}/>
    <Preview markdown={markdown} />
    </div>
    </div>
  )
}

export default App

