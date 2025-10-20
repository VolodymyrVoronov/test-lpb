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
          <span className={cn("size-[1em]")}>{icon}</span>
        )}

        {text && <span>{text}</span>}

        {icon && iconPosition === "end" && (
          <span className={cn("size-[1em]")}>{icon}</span>
        )}
      </div>
    );
  });
};

export default memo(Badge);
