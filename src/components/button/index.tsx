interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
}

const Button = ({ text, ...props }: Props) => {
  return (
    <button
      {...props}
      className="flex shadow-lg px-8 py-3 rounded-2xl border-2 justify-center items-center hover:bg-gray-200 gap-2"
    >
      {text}
    </button>
  );
};

export default Button;
