import Card from "../card";
import { usePokemon } from "../../hooks/usePokemon";
import { COLORS } from "../../constants";
import Badge from "../badge";

interface Props {
  name: string;
  nickname: string;
  onRemove: (nickname: string) => void
}

const MyPokemonCard = ({ name, nickname, onRemove }: Props) => {
  const { pokemon } = usePokemon(name);
  const imgUrl = pokemon?.sprites.other?.["official-artwork"].front_default;

  return (
    <div className="relative">
      <button
        onClick={() => onRemove(nickname)}
        className="absolute top-2 right-2 rounded-full z-10 p-1 aspect-square w-8 hover:bg-gray-200"
      >
        ✕
      </button>
      <Card to={`/details/tamed/${pokemon?.name}`} className="relative">
        <p className="text-2xl text-center">{nickname}</p>
        <div className="h-[208px]">{imgUrl && <img src={imgUrl} alt={name} />}</div>
        <div className="flex flex-col gap-2">
          <p className="capitalize text-2xl">{pokemon?.name}</p>
          <div className="flex gap-1">
            {pokemon?.types.map((v) => (
              <Badge
                text={v.type.name}
                colorHex={COLORS.typeColors[v.type.name]}
              />
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MyPokemonCard;
