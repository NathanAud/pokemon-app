import { useQuery } from "@tanstack/react-query";
import { getPokemonByName } from "../services/pokemon/api";

export const usePokemon = (name: string) => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["pokemon", name],
    queryFn: () => getPokemonByName(name),
    staleTime: 1000 * 60 * 5,
  });

  return { pokemon: data, error, isLoading };
};
