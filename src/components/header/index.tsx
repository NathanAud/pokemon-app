import { Link } from "react-router";

const Header = () => {
  return (
    <>
      <header className={"w-full px-8 py-4 hidden md:flex gap-4"}>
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
      <header className="flex md:hidden justify-center py-4 sticky top-0 bg-white">
          <img src="/images/Poké_Ball_icon.svg" alt="" className="w-20" />
      </header>
    </>
  );
};

export default Header;
