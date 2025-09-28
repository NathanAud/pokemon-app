import { usePokemonList } from "../../hooks/usePokemonList";
import PokemonList from "../../components/pokemonList";
import PokemonCard from "../../components/pokemonCard";

const ListScreen = () => {
  const { pokemonList } = usePokemonList();

  return (
    <div className="p-10">
      {pokemonList && (
        <PokemonList
          pokemons={pokemonList!}
          renderItem={(v) => <PokemonCard key={v.name} name={v.name} />}
        />
      )}
    </div>
  );
};

export default ListScreen;
