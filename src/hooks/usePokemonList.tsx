import { type NamedAPIResource, type NamedAPIResourceList } from "pokenode-ts";
import { useEffect, useState } from "react";
import { getPokemonList } from "../services/pokemon";

export const usePokemonList = () => {
  const [pokemonList, setPokemonList] = useState<NamedAPIResource[]>();

  useEffect(() => {
    (async () => setPokemonList((await getPokemonList()).results))();
  }, []);

  return { pokemonList };
};
