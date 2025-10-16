import React from 'react'
import type { Pokemon } from '../models/types'

interface CardPokemonProps {
  pokemon : Pokemon
  onClick : () => void
}


const CardPokemon: React.FC<CardPokemonProps> = ({pokemon, onClick}) => {
  return (
    <div onClick={onClick}>
      <div>{pokemon.name}</div>
      <div></div>
      <div></div>
    </div>
  )
}

export default CardPokemon
