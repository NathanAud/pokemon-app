import React, { type HTMLAttributes } from "react";
import { Link } from "react-router";
import { cn } from "../../lib/utils";

interface Props extends HTMLAttributes<HTMLElement> {}

const Header = ({className}: Props) => {
  return (
    <header className={cn("w-full px-8 py-4 flex gap-4", className)}>
      <Link to={"/"}>
        <img src="/images/Poké_Ball_icon.svg" alt="" className="w-20" />
      </Link>
      <nav className="flex gap-2 items-center">
        <Link to={"/"} className="p-4">
          Home
        </Link>
        <Link to={"/mypokemon"} className="p-4">
          My Pokemon
        </Link>
      </nav>
    </header>
  );
};

export default Header;
