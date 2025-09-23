import { useThemeToggle } from "@/hooks/useThemeToggle";

const MainHeader = () => {
  const themeToggle = useThemeToggle();

  return (
    <div className="grid w-full grid-cols-3 items-center justify-center p-1">
      <div className="justify-self-start">Menu</div>
      <div className="justify-self-center">Do-Undo | Devices</div>
      <div className="justify-self-end">{themeToggle}</div>
    </div>
  );
};

export default MainHeader;
