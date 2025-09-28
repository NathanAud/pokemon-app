import type { NamedAPIResource } from "pokenode-ts";
import PokemonCard from "../pokemonCard";
import type { ReactNode } from "react";

interface Props<T> {
  pokemons: T[];
  renderItem: (pokemon: T) => ReactNode;
}

const PokemonList = <T extends {name: string}>({ pokemons, renderItem }: Props<T>) => {
  return (
    <div
      className="grid place-items-center gap-6 flex-1"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(15rem, 2fr))" }}
    >
      {pokemons.map((v) => renderItem(v))}
    </div>
  );
};

export default PokemonList;
