import type { NamedAPIResourceList, Pokemon } from './type';
import axios from "axios";

const BASE_URL = 'https://pokeapi.co/api/v2/'

async function get<T>(path: string) {
    try {
        const response = await axios.get(BASE_URL + path);
        return response.data as T;
    } catch (error: any) {
        console.error(error);
        throw new Error(error.response?.data?.message || "Failed to fetch");
    }   
}


export const getPokemonList = async (offset: number) => {
    return await get<NamedAPIResourceList>(`pokemon/?offset=${offset}`);  
};

export const getPokemonByName = async (name: string) => {
    return await get<Pokemon>(`pokemon/${name}`)
} 