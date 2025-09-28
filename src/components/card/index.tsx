import { type ReactNode } from "react";
import { Link, type To } from "react-router";

interface Props {
  to: To;
  children: ReactNode;
}

const Card = ({ to, children }: Props) => {
  return (
    <Link className="flex flex-col shadow-md p-4 rounded-4xl w-50" to={to}>
      {children}
    </Link>
  );
};

export default Card;
