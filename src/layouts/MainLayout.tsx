import { type ReactNode } from "react";

interface IMainLayoutProps {
  children: [ReactNode, ReactNode, ReactNode, ReactNode, ReactNode];
}

const MainLayout = ({
  children: [header, left, main, right, footer],
}: IMainLayoutProps) => {
  return (
    <div className="grid h-[100svh] w-full [grid-template-columns:300px_1fr_300px] [grid-template-rows:auto_1fr_auto] [grid-template-areas:'header_header_header''left_main_right''footer_footer_footer']">
      <div className="[grid-area:header]">{header}</div>
      <div className="[grid-area:left]">{left}</div>
      <div className="[grid-area:main]">{main}</div>
      <div className="[grid-area:right]">{right}</div>
      <div className="[grid-area:footer]">{footer}</div>
    </div>
  );
};

export default MainLayout;
