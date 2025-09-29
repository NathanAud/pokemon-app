import { useQuery } from "@tanstack/react-query";
import { getPokemonByName } from "../services/pokemon/api";

export const usePokemon = (name: string) => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["pokemon", name],
    queryFn: () => getPokemonByName(name),
  });

  return { pokemon: data, error, isLoading };
};
