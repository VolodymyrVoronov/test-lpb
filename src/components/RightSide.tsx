import { type ReactNode } from "react";

interface IRightSideProps {
  children: ReactNode;
}

const RightSide = ({ children }: IRightSideProps) => {
  return <div className="flex flex-col gap-2 p-1">{children}</div>;
};

export default RightSide;
