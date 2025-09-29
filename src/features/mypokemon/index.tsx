import { useEffect, useState } from "react";
import MyPokemonCard from "../../components/myPokemonCard";
import PokemonList from "../../components/pokemonList";

interface CaughtPokemon {
  name: string;
  nickname: string;
}

const MyPokemonScreen = () => {
  //   const pokemons = JSON.parse(
  //     localStorage.getItem("caughtPokemon") ?? "[]"
  //   ) as CaughtPokemon[];

  const [pokemons, setPokemons] = useState<CaughtPokemon[]>(
    JSON.parse(localStorage.getItem("caughtPokemon") ?? "[]")
  );

  const deletePokemon = (nickname: string) => {
    const stored = JSON.parse(
      localStorage.getItem("caughtPokemon") ?? "[]"
    ) as CaughtPokemon[];
    const deleted = stored.filter((v) => v.nickname !== nickname);
    localStorage.setItem("caughtPokemon", JSON.stringify(deleted));
    setPokemons(deleted);
  };

  return (
    <>
      {pokemons.length === 0 ? (
        <div className="h-full">
          <p className="text-center">Go catch some pokemons!</p>
        </div>
      ) : (
        <PokemonList
          pokemons={pokemons}
          renderItem={(v) => (
            <MyPokemonCard
              key={v.nickname}
              name={v.name}
              nickname={v.nickname}
              onRemove={deletePokemon}
            />
          )}
        />
      )}
    </>
  );
};

export default MyPokemonScreen;
