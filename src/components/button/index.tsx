import { cn } from "../../lib/utils"; 

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
}

const Button = ({ text, className, ...props }: Props) => {
  return (
    <button
      {...props}
      className={cn(
        "flex shadow-lg px-8 py-3 rounded-2xl border-2 justify-center items-center bg-white hover:bg-gray-200 gap-2 hover:cursor-pointer",
        className
      )}
    >
      {text}
    </button>
  );
};

export default Button;
