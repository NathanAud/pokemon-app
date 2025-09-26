import { PokemonClient } from "pokenode-ts"

const api = new PokemonClient();


export const getPokemonList = async () => {
    return await api.listPokemons()
};

export const getPokemonByName = async (name: string) => {
    return await api.getPokemonByName(name);
} 