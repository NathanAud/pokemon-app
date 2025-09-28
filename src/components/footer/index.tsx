import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="w-full py-4 flex justify-evenly sticky bottom-0 bg-white md:hidden text-xs whitespace-nowrap">
      <Link to={"/"} className="flex flex-col items-center px-4">
        <img src="/images/home.png" alt="" className="w-8" />
        <p>Home</p>
      </Link>
      <Link to={"/mypokemon"} className="flex flex-col items-center">
        <img src="/images/Pokeball.svg" alt="" className="w-8" />
        <p className="">My Pokemon</p>
      </Link>
    </footer>
  );
};

export default Footer;
