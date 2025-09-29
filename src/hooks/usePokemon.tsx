import { useEffect, useState } from "react";
import { getPokemonByName } from "../services/pokemon/api";
import type { Pokemon } from "../services/pokemon";

export const usePokemon = (name: string) => {
  const [pokemon, setPokemon] = useState<Pokemon>();

  useEffect(() => {
    (async () => setPokemon(await getPokemonByName(name)))();
  }, [name]);

  return { pokemon };
};
