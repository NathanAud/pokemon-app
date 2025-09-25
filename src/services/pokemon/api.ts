import { PokemonClient } from "pokenode-ts"

export const getPokemonList = async () => {
    const api = new PokemonClient();

    return await api.listPokemons()
  
};