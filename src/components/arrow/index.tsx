import React, { type MouseEventHandler } from "react";

interface Props {
  left?: boolean;
  onClick: () => void;
}

const Arrow = ({ left, onClick }: Props) => {
  return (
    <img
      src="/images/arrow.png"
      alt=""
      className={`w-10 hover:cursor-pointer ${left && "rotate-180"}`}
      onClick={() => onClick()}
    />
  );
};

export default Arrow;
