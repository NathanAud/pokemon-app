import React from 'react'
import { usePokemonList } from '../../hooks/usePokemonList';

const ListScreen = () => {

    const {pokemonList} = usePokemonList();
    
    
  return (
    <ul>
        {pokemonList?.map(v => 
            <li>{v.name}</li>
        )}
    </ul>
  )
}

export default ListScreen