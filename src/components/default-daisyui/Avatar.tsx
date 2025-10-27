import { cn } from "@/lib/utils";
import type { IBuilderItemAvatar } from "@/types";

const Avatar = ({ content }: IBuilderItemAvatar) => {
  return content.map((item) => {
    const {
      id,
      image,
      hasPresenceIndicator,
      hasRing,
      ringColor,
      size,
      mask,
      rounded,
    } = item;

    return (
      <div
        key={id}
        className={cn("avatar", hasPresenceIndicator ? "avatar-online" : "")}
      >
        <div
          className={cn(
            rounded === "none" ? "" : `rounded-${rounded}`,
            hasRing
              ? "ring-primary ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2"
              : "",
            ringColor && hasRing ? `ring-[${ringColor}]` : "",
            size === "xs" && "w-8",
            size === "sm" && "w-12",
            size === "md" && "w-16",
            size === "lg" && "w-24",
            size === "xl" && "w-32",
            mask ? `mask ${mask}` : "",
          )}
        >
          <img src={image} />
        </div>
      </div>
    );
  });
};

export default Avatar;
