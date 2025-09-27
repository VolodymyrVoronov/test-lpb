import { type ReactNode } from "react";

import ShadowWrapper from "./ShadowWrapper";

interface IBuilderWrapperProps {
  children: ReactNode;
}

const BuilderWrapper = ({ children }: IBuilderWrapperProps) => {
  return <ShadowWrapper>{children}</ShadowWrapper>;
};

export default BuilderWrapper;
