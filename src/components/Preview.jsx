function Preview({markdown}){
    return(
        <div className="p-4">
            <h2 className="font-semibold text-black text-xl">Preview</h2>

            <p>{markdown}</p>
        </div>
      
    )
}
export default Preview