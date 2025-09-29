import React, { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import Button from "../../components/button";
import { usePokemon } from "../../hooks/usePokemon";
import { Dialog, DialogContent, DialogTitle } from "../../components/dialog";
import { Input } from "../../components/input";
import Footer from "../../components/footer";

const BattleScreen = () => {
  const { pokemon } = usePokemon(useParams().name ?? "");
  const navigate = useNavigate();
  const [isPokemonFled, setIsPokemonFled] = useState(false);
  const [isPokemonCaught, setIsPokemonCaught] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFight = () => {
    if (Math.round(Math.random())) {
      setIsPokemonCaught(true);
    } else {
      setIsPokemonFled(true);
    }
  };

  const submitName = () => {
    const nickname = inputRef.current?.value;
    const name = pokemon?.name;
    const prevCaught = JSON.parse(
      localStorage.getItem("caughtPokemon") ?? "[]"
    ) as { name: string; nickname: string }[];
    if (prevCaught.some((v) => v.nickname === nickname)) {
      alert("You've used that name already!");
      return;
    }
    localStorage.setItem(
      "caughtPokemon",
      JSON.stringify([...prevCaught, { name, nickname }])
    );
    navigate("/mypokemon");
  };

  return (
    <div className="bg-slate-900 flex justify-center rounded-2xl font-pokemon">
      <div className="flex flex-col h-screen w-full max-w-6xl">
        <div className="w-full min-h-1/2 relative">
          <img
            src="/images/battle-bg.png"
            alt=""
            className="w-full min-h-full rounded-t-2xl"
          />
          <div className="absolute top-0 left-0 w-full h-full grid grid-rows-3 items-center gap-10">
            <div className="flex justify-center items-start">
              <div className="border-4 border-amber-300 bg-amber-50 p-2 sm:py-6 sm:px-10 rounded-2xl">
                <p className="text-xs sm:text-lg">
                  Wild <span className="capitalize">{pokemon?.name}</span>{" "}
                  appeared!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2">
              <div className="col-start-2 flex justify-center items-center">
                <img
                  src={`${pokemon?.sprites.front_default}`}
                  alt="Wild Pokémon"
                  className="h-50"
                />
              </div>
            </div>

            <div className="grid grid-cols-2">
              <div className="flex justify-center items-end">
                <img
                  src="/images/ash-sprite.png"
                  alt="Your Pokémon"
                  className="h-40"
                />
              </div>
            </div>
          </div>
        </div>
        <div className=" bg-gray-400 flex-1 flex p-2 gap-2 flex-wrap rounded-b-2xl z-10">
          <div className="border-4 border-amber-300 bg-amber-50 flex-1 p-5 rounded-4xl">
            <p className="sm:text-xl">What will you do?</p>
          </div>
          <div className="flex-1 flex gap-1 text-2xl sm:text-4xl flex-wrap">
            <Button
              text="Fight"
              className="flex-1 rounded-4xl"
              onClick={handleFight}
            />
            <Button
              text="Run"
              className="flex-1 rounded-4xl"
              onClick={() => navigate("/")}
            />
          </div>
        </div>
        <Footer />
      </div>
      <Dialog open={isPokemonFled} onOpenChange={setIsPokemonFled}>
        <DialogContent className="bg-white">
          <DialogTitle className="font-pokemon font-medium text-sm md:text-base">
            Oh no! The Pokémon broke free!
          </DialogTitle>
          <Button
            text="Go Home"
            onClick={() => navigate("/")}
            className="font-pokemon text-sm md:text-base"
          />
        </DialogContent>
      </Dialog>

      <Dialog open={isPokemonCaught} onOpenChange={setIsPokemonCaught}>
        <DialogContent className="bg-white" showCloseButton={false}>
          <DialogTitle className="font-pokemon font-medium">
            Gotcha! <span className="capitalize">{pokemon?.name}</span> was
            caught!
          </DialogTitle>
          <div className="flex flex-col gap-4 font-pokemon md:text-sm">
            <div className="flex flex-col gap-1">
              <label htmlFor="name">Give it a name:</label>
              <Input ref={inputRef} type="text" id="name" />
            </div>
            <div className="flex justify-center">
              <Button
                text="Submit"
                className="py-1"
                onClick={submitName}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BattleScreen;
