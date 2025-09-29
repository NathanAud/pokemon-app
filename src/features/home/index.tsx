import { usePokemonList } from "../../hooks/usePokemonList";
import PokemonList from "../../components/pokemonList";
import PokemonCard from "../../components/pokemonCard";
import { useNavigate } from "react-router";
import { useQuery } from "../../hooks/useQuery";
import { useEffect, useState } from "react";
import type { NamedAPIResource } from "pokenode-ts";
import Arrow from "../../components/arrow";

const Home = () => {
  const query = useQuery();
  const offset = +(query.get('offset') ?? 0)
  const {pokemonList} = usePokemonList(offset)
  const navigate = useNavigate();
  console.log(pokemonList)

  const nextPage = () => {
    navigate(`/?offset=${Math.min(offset+20, 1302)}`)
  };
  
  const prevPage = () => {
    navigate(`/?offset=${Math.max(offset-20, 0)}`)
  }


  return (
    <div className="py-10 px-5 md:flex items-center flex-col md:flex-row">
      <div className="hidden md:block">
        <Arrow left={true} onClick={prevPage}/>
      </div>
      {pokemonList && (
        <PokemonList
          pokemons={pokemonList!}
          renderItem={(v) => <PokemonCard key={v.name} name={v.name} />}
        />
      )}
      <div className="hidden md:block">
        <Arrow onClick={nextPage}/>
      </div>
      <div className="md:hidden flex justify-between p-10">
        <Arrow left={true} onClick={prevPage}/>
        <Arrow onClick={nextPage}/>
      </div>
    </div>
  );
};

export default Home;
