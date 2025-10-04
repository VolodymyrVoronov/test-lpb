import { type ReactNode } from "react";

interface IRightSideProps {
  children: ReactNode;
}

const RightSide = ({ children }: IRightSideProps) => {
  return <div className="flex flex-col gap-2 overflow-hidden">{children}</div>;
};

export default RightSide;
