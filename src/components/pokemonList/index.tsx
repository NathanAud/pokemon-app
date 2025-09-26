import type { NamedAPIResource } from "pokenode-ts";
import React from "react";
import PokemonCard from "../pokemonCard";

interface Props {
  pokemons: NamedAPIResource[];
}

const PokemonList = ({ pokemons }: Props) => {
  return (
    <div
      className="grid justify-center gap-10"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}
    >
      {pokemons.map((v) => (
        <PokemonCard key={v.name} name={v.name} />
      ))}
    </div>
  );
};

export default PokemonList;
