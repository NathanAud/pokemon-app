import { usePokemonList } from "../../hooks/usePokemonList";
import PokemonList from "../../components/pokemonList";

const ListScreen = () => {
  const { pokemonList } = usePokemonList();

  return (
    <div className="p-10">
      {pokemonList && <PokemonList pokemons={pokemonList!} />}
    </div>
  );
};

export default ListScreen;
