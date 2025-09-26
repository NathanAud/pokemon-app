import React from 'react'
import { usePokemon } from '../../hooks/usePokemon'
import { Link, useNavigate } from 'react-router'

interface Props {
    name: string
}


const PokemonCard = ({name}: Props) => {
    const {pokemon} = usePokemon(name);
    const imgUrl = pokemon?.sprites.other?.['official-artwork'].front_default
    
    
  return (
    <Link className='flex flex-col' to={`/detail/${pokemon?.name}`}>
        {imgUrl && <img src={imgUrl} alt="" />}
        <div>
            <p>{pokemon?.name}</p>
        </div>
    </Link>
  )
}

export default PokemonCard