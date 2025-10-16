import React from 'react'



const getDetailPOkemon = async (pokemonName: string) => {
    const API = 'https://pokeapi.co/api/v2/pokemon/' + pokemonName
    const response = await fetch(API)
    const data = await response.json()
    return data

}

export default { getDetailPOkemon }

