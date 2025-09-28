import { useNavigate, useParams } from "react-router";
import { usePokemon } from "../../hooks/usePokemon";
import Badge from "../../components/badge";
import { COLORS } from "../../constants";
import DetailsSection from "../../components/detailsSection";
import { Progress } from "../../components/progress";
import Button from "../../components/button";

const DetailsScreen = () => {
  const { status, name } = useParams();
  const { pokemon } = usePokemon(name ?? "");
  const imgUrl = pokemon?.sprites.other?.["official-artwork"].front_default;
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col p-10 md:p-20 gap-10">
      <div className="flex justify-center gap-10 flex-wrap ">
        <div className="flex flex-col gap-4 justify-center w-fit max-w-96">
          <img src={imgUrl!} alt="" className="max-w-full" />
          <div className="flex gap-2">
            <h1 className="text-2xl sm:text-4xl capitalize">{pokemon?.name}</h1>
            <h1 className="text-xl sm:text-2xl text-gray-500">{`#${pokemon?.id}`}</h1>
          </div>
          <div className="flex gap-2">
            {pokemon?.types.map((v) => (
              <Badge
                text={v.type.name}
                colorHex={COLORS.typeColors[v.type.name]}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col flex-2 sm:min-w-md">
          <div className="flex gap-4 flex-1 flex-wrap">
            <DetailsSection title="Abilities">
              <div className="flex flex-col">
                {pokemon?.abilities.map((v) => (
                  <p>{v.ability.name}</p>
                ))}
              </div>
            </DetailsSection>
            <DetailsSection title="Moves">
              <div className="flex flex-col">
                {pokemon?.moves.slice(0, 5).map((v) => (
                  <p>{v.move.name}</p>
                ))}
              </div>
            </DetailsSection>
            <DetailsSection title="Height">{pokemon?.height}</DetailsSection>
            <DetailsSection title="Weight">{pokemon?.weight}</DetailsSection>
          </div>
          <DetailsSection title="Stats">
            <table className="border-collapse">
              <tbody>
                {pokemon?.stats.map((v) => (
                  <tr key={v.stat.name} className="flex flex-wrap md:table-row">
                    <td className="p-2 capitalize w-fit whitespace-nowrap">
                      {v.stat.name}
                    </td>
                    <td className="p-2">{v.base_stat}</td>
                    <td className="p-2 w-full">
                      <Progress value={(v.base_stat / 255) * 100} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DetailsSection>
        </div>
      </div>
      {status === "wild" && (
        <Button
          text="Catch!"
          onClick={() => navigate(`../battle/${pokemon?.name}`)}
        />
      )}
    </div>
  );
};

export default DetailsScreen;
