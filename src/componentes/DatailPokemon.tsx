import React from 'react'

interface DatailPokemonProps {
  pokemonName: string
}


const DatailPokemon: React.FC<DatailPokemonProps> = ({ pokemonName }) => {


  return (
    <div>
      {pokemonName}
    </div>
  )
}

export default DatailPokemon
