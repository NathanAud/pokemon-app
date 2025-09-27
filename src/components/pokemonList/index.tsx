import type { NamedAPIResource } from "pokenode-ts";
import PokemonCard from "../pokemonCard";

interface Props {
  pokemons: NamedAPIResource[];
}

const PokemonList = ({ pokemons }: Props) => {
  return (
    <div
      className="grid place-items-center gap-10"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(200px, 2fr))" }}
    >
      {pokemons.map((v) => (
        <PokemonCard key={v.name} name={v.name} />
      ))}
    </div>
  );
};

export default PokemonList;
