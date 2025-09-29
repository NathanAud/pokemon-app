import { usePokemon } from "../../hooks/usePokemon";
import Badge from "../badge";
import { COLORS } from "../../constants";
import Card from "../card";

interface Props {
  name: string;
}

const PokemonCard = ({ name }: Props) => {
  const { pokemon } = usePokemon(name);
  const imgUrl = pokemon?.sprites.other?.["official-artwork"].front_default;
  return (
      <Card to={`/details/wild/${pokemon?.name}`}>
        <div className="h-[208px]">{imgUrl && <img src={imgUrl} alt={`${name}`} />}</div>
        <div className="flex flex-col gap-2">
          <p className="capitalize text-base">{pokemon?.name}</p>
          <div className="flex gap-1">
            {pokemon?.types.map((v) => (
              <Badge text={v.type.name} colorHex={COLORS.typeColors[v.type.name]} />
            ))}
          </div>
        </div>
      </Card>
  );
};

export default PokemonCard;
