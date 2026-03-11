import { useState, useEffect } from "react"

function SearchBar({ onSearch }) {

  const [searchText, setSearchText] = useState("")

 
  useEffect(() => {

    const timer = setTimeout(() => {
      onSearch(searchText)
    }, 500)

    return () => clearTimeout(timer)

  }, [searchText])

  return (

    <div className="flex justify-center mb-8">

      <input
        type="text"
        placeholder="Search country..."
        className="border p-3 w-80 rounded shadow"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

    </div>

  )

}

export default SearchBar