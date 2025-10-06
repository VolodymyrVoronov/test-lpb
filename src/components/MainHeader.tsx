import BuilderModeSwitch from "./BuilderModeSwitch";
import DeviceToggle from "./DeviceToggle";
import Menu from "./Menu";
import ThemeToggle from "./ThemeToggle";
import UndoRedoButtons from "./UndoRedoButtons";

const MainHeader = () => {
  return (
    <div className="grid w-full grid-cols-3 items-center justify-center p-1">
      <div className="justify-self-start">
        <Menu />
      </div>

      <div className="flex flex-row gap-10 justify-self-center">
        <UndoRedoButtons />
        <DeviceToggle />
        <BuilderModeSwitch />
      </div>

      <div className="justify-self-end">
        <ThemeToggle />
      </div>
    </div>
  );
};

export default MainHeader;
