interface Props {
  text: string;
  colorHex: string;
}

const Badge = ({ text, colorHex: color }: Props) => {
  return (
    <div
      className="rounded-4xl px-4 py-1 w-fit capitalize text-white text-xs"
      style={{ backgroundColor: `${color}` }}
    >
      {text}
    </div>
  );
};

export default Badge;
