import { type NamedAPIResource, type NamedAPIResourceList } from "pokenode-ts";
import { useEffect, useState } from "react";
import { getPokemonList } from "../services/pokemon";

export const usePokemonList = (offset: number) => {
  const [pokemonList, setPokemonList] = useState<NamedAPIResource[]>();
  console.log(offset)
  useEffect(() => {
    (async () => setPokemonList((await getPokemonList(offset)).results))();
  }, [offset]);

  return { pokemonList };
};
