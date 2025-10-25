import { IconPickerItem } from "@locaop/icon-picker";
import { memo } from "react";

import { cn } from "@/lib/utils";
import type { IBuilderItemBadge } from "@/types";

const Badge = ({ content }: IBuilderItemBadge) => {
  return content.map((item) => {
    const { id, text, icon, size, badge, iconPosition } = item;

    return (
      <div
        key={id}
        className={cn(
          "badge flex flex-row items-center justify-center gap-2 px-3",
          size,
          badge,
        )}
      >
        {icon && iconPosition === "start" && (
          <IconPickerItem icon={icon} size={24} />
        )}

        {text && <span>{text}</span>}

        {icon && iconPosition === "end" && (
          <IconPickerItem icon={icon} size={24} />
        )}
      </div>
    );
  });
};

export default memo(Badge);
