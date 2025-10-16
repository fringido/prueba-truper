import React from 'react'

interface SearchBarProps {
  search: string
  setSearch: (value:string) => void
}


const SearchBar: React.FC<SearchBarProps> = ({search, setSearch}) => {
    console.log(search)
  return (
    <div>
      <input type="text" 
      placeholder='Busca tu pokemon'
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  )
}

export default SearchBar
