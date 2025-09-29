import { useQuery } from "@tanstack/react-query";
import { getPokemonList } from "../services/pokemon";

export const usePokemonList = (offset: number) => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["pokemonList", offset],
    queryFn: () => getPokemonList(offset),
    staleTime: 1000 * 60 * 5,
  });

  const pokemonList = data?.results;

  return { pokemonList, error, isLoading };
};
