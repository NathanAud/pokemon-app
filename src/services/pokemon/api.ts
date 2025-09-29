import { PokemonClient } from "pokenode-ts"

const api = new PokemonClient();


export const getPokemonList = async (offset: number) => {
    return await api.listPokemons(offset);
    
};

export const getPokemonByName = async (name: string) => {
    return await api.getPokemonByName(name);
} 