import { type ReactNode } from "react";

interface IBuilderItemsProps {
  children: ReactNode;
}

const BuilderItems = ({ children }: IBuilderItemsProps) => {
  return children;
};

export default BuilderItems;
