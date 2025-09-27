import { usePokemon } from "../../hooks/usePokemon";
import { Link} from "react-router";
import Badge from "../badge";
import { COLORS } from "../../constants";

interface Props {
  name: string;
}

const PokemonCard = ({ name }: Props) => {
  const { pokemon } = usePokemon(name);
  const imgUrl = pokemon?.sprites.other?.["official-artwork"].front_default;
  return (
    <Link className="flex flex-col shadow-md p-4 rounded-4xl w-50" to={`/details/${pokemon?.name}`}>
      {imgUrl && <img src={imgUrl} alt="" />}
      <div className="flex flex-col gap-2">
        <p className="capitalize text-2xl">{pokemon?.name}</p>
        <div className="flex gap-1">
          {pokemon?.types.map((v) => (
            <Badge text={v.type.name} colorHex={COLORS.typeColors[v.type.name]} />
          ))}
        </div>
      </div>
    </Link>
  );
};

export default PokemonCard;
