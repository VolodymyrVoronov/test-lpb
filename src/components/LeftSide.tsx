import { type ReactNode } from "react";

interface ILeftSideProps {
  children: ReactNode;
}

const LeftSide = ({ children }: ILeftSideProps) => {
  return <div className="flex flex-col gap-2 px-1">{children}</div>;
};

export default LeftSide;
