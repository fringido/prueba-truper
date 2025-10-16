
import React from 'react'



export default async function getPokemons() {
    const   API = 'https://pokeapi.co/api/v2/pokemon'
    const response = await fetch(API)
    
    if(!response){
        throw new Error('Fallo de conexion')
    }
    const data = await response.json()
    return data
}   
