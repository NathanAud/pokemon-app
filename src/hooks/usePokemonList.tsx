import { useEffect, useState } from "react";
import { getPokemonList, type NamedAPIResource } from "../services/pokemon";

export const usePokemonList = (offset: number) => {
  const [pokemonList, setPokemonList] = useState<NamedAPIResource[]>();
  console.log(offset)
  useEffect(() => {
    (async () => setPokemonList((await getPokemonList(offset)).results))();
  }, [offset]);

  return { pokemonList };
};
