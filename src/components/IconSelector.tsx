import { IconPicker, type IconType } from "@locaop/icon-picker";
import { memo } from "react";

interface IIconSelectorProps {
  value?: IconType | "";

  onSelect: (value: IconType | "") => void;
}

const IconSelector = ({ value, onSelect }: IIconSelectorProps) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <IconPicker
        hideSearch
        value={value || ""}
        onChange={(v) => onSelect(v)}
        containerStyles={{
          name: "icon-picker-container",
          styles: "background: #ff97cc;",
        }}
      />
    </div>
  );
};

export default memo(IconSelector);
