import React from "react";
import { useParams } from "react-router";
import Button from "../../components/button";
import { usePokemon } from "../../hooks/usePokemon";

const BattleScreen = () => {
      const { pokemon } = usePokemon(useParams().name ?? "");


  return (
    <div className="bg-slate-900 flex justify-center rounded-2xl">
      <div className="flex flex-col h-screen w-full max-w-6xl">
        <div className="w-full min-h-1/2 relative">
          <img
            src="/images/battle-bg.png"
            alt=""
            className="w-full min-h-full rounded-t-2xl"
          />
          <div className="absolute top-0 left-0 w-full h-full grid grid-rows-3 items-center gap-10">
            {/* Top row — message / HP bar */}
        <div className="flex justify-center items-start">
          <div className="border-4 border-amber-300 bg-amber-50 p-2 sm:py-6 sm:px-10 rounded-2xl">
            <p className="text-sm lg:text-2xl">
              Wild <span className="capitalize">{pokemon?.name}</span> appeared!
            </p>
          </div>
        </div>

        {/* Middle row — enemy sprite */}
        <div className="grid grid-cols-2">
            <div></div>
            <div className="flex justify-center items-center">
              <img
                src={`${pokemon?.sprites.front_default}`}
                alt="Wild Pokémon"
                className="h-full sm:h-40"
              />
            </div>
        </div>

        {/* Bottom row — your Pokémon sprite */}
        <div className="grid grid-cols-2">
            <div className="flex justify-center items-end">
              <img
                src="/images/ash-sprite.png"
                alt="Your Pokémon"
                className="h-full lg:h-40"
              />
            </div>
        </div>
          </div>
        </div>
        <div className=" bg-gray-400 flex-1 flex p-2 gap-2 flex-wrap rounded-b-2xl z-10">
          <div className="border-4 border-amber-300 bg-amber-50 flex-1 p-5 rounded-4xl">
            <p className="text-2xl">What will you do?</p>
          </div>
          <div className="flex-1 flex gap-1 text-4xl flex-wrap">
            <Button text="Fight" className="flex-1 rounded-4xl" />
            <Button text="Run" className="flex-1 rounded-4xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BattleScreen;
