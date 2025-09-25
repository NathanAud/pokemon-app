import React from "react";
import { usePokemonList } from "../../hooks/usePokemonList";
import { useNavigate } from "react-router";

const ListScreen = () => {
  const { pokemonList } = usePokemonList();
  const navigate = useNavigate();

  return (
    <ul>
      {pokemonList?.map((v) => (
        <li onClick={() => navigate(`/detail/${v.name}`)}>
            {v.name}
        </li>
      ))}
    </ul>
  );
};

export default ListScreen;
