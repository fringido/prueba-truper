
import { useEffect, useState } from 'react'
import './App.css'
import getPokemons from './hooks/pokemonsServices'
import CardPokemon from './componentes/CardPokemon'
import SearchBar from './componentes/SearchBar'
import DatailPokemon from './componentes/DatailPokemon'
import type { Pokemon } from './models/types'

function App() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([])
  const [search, setSearch] = useState('')

  const [ditailPokemon, setDitailPokemon] = useState(false)
  const [pokemonName, setPOkemonName] = useState('')


  const showDetailPokemon = (name: string) => {
    if (ditailPokemon) {
      setDitailPokemon(false)
    }
    setDitailPokemon(true)
    setPOkemonName(name)
  }


  useEffect(() => {

    getPokemons().then(data => {
      console.log(data)
      setPokemons(data.results)
    })
  }, [])

  const filterPokemons = pokemons.filter(pokemon => {
    return pokemon.name.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <>
      <div>
        <h1>Pokemon Api</h1>
        {ditailPokemon && <DatailPokemon pokemonName={pokemonName} />}
        <SearchBar search={search} setSearch={setSearch} />
        {filterPokemons.map(pokemon => <CardPokemon onClick={() => showDetailPokemon(pokemon.name)} key={pokemon.name} pokemon={pokemon} />)}

      </div>

    </>
  )
}

export default App
