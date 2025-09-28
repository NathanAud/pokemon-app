import { usePokemonList } from "../../hooks/usePokemonList";
import PokemonList from "../../components/pokemonList";
import PokemonCard from "../../components/pokemonCard";

const Home = () => {
  const { pokemonList } = usePokemonList();

  return (
    <div className="py-10 px-5 md:flex items-center flex-col md:flex-row">
      <div className="hidden md:block"><img src="/images/arrow.png" alt="" className="rotate-180 w-10"/></div>
      {pokemonList && (
        <PokemonList
          pokemons={pokemonList!}
          renderItem={(v) => <PokemonCard key={v.name} name={v.name} />}
        />
      )}
      <div className="hidden md:block"><img src="/images/arrow.png" alt="" className="w-10"/></div>
      <div className="md:hidden flex justify-between p-10">
        <img src="/images/arrow.png" alt="" className="rotate-180 w-10"/>
        <img src="/images/arrow.png" alt="" className="w-10"/>
      </div>
    </div>

  );
};

export default Home;
