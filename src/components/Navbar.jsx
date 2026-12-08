function Navbar(){
    return (
        <nav className="bg-slate-600 text-white p-4 font-bold text-2xl flex justify-between items-center ">
            <h1>Markdown Editor</h1>
            <button className="bg-blue-700 px-4 py-2 rounded-sm">Save</button>
        </nav>
    )
}

export default Navbar