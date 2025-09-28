import { type ReactNode } from "react";
import { Link, type LinkProps} from "react-router";
import { cn } from "../../lib/utils";

interface Props extends LinkProps {
  children: ReactNode;
}

const Card = ({ to, className, children }: Props) => {
  return (
    <Link
      className={cn("flex flex-col shadow-md p-4 rounded-4xl w-50", className)}
      to={to}
    >
      {children}
    </Link>
  );
};

export default Card;
