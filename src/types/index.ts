import type { JSX } from "react";

export type Device = "mobile" | "tablet" | "desktop" | "full";

export type Mask =
  | "mask-squircle"
  | "mask-heart"
  | "mask-hexagon"
  | "mask-hexagon-2"
  | "mask-decagon"
  | "mask-pentagon"
  | "mask-diamond"
  | "mask-square"
  | "mask-circle"
  | "mask-star"
  | "mask-star-2"
  | "mask-triangle"
  | "mask-triangle-2"
  | "mask-triangle-3"
  | "mask-triangle-4"
  | "mask-half-1"
  | "mask-half-2";

export type Badge =
  | "badge-outline"
  | "badge-dash"
  | "badge-soft"
  | "badge-ghost"
  | "badge-neutral"
  | "badge-primary"
  | "badge-secondary"
  | "badge-accent"
  | "badge-info"
  | "badge-success"
  | "badge-warning"
  | "badge-error";

export type BadgeSize =
  | "badge-xs"
  | "badge-sm"
  | "badge-md"
  | "badge-lg"
  | "badge-xl";

export type CardSize =
  | "card-xs"
  | "card-sm"
  | "card-md"
  | "card-lg"
  | "card-xl";

export type ChatBubble =
  | "chat-bubble-neutral"
  | "chat-bubble-primary"
  | "chat-bubble-secondary"
  | "chat-bubble-accent"
  | "chat-bubble-info"
  | "chat-bubble-success"
  | "chat-bubble-warning"
  | "chat-bubble-error";

export type KDBSize = "kbd-xs" | "kbd-sm" | "kbd-md" | "kbd-lg" | "kbd-xl";

export type Status =
  | "status-neutral"
  | "status-primary"
  | "status-secondary"
  | "status-accent"
  | "status-info"
  | "status-success"
  | "status-warning"
  | "status-error";

export type StatusSize =
  | "status-xs"
  | "status-sm"
  | "status-md"
  | "status-lg"
  | "status-xl";

export type TableSize =
  | "table-xs"
  | "table-sm"
  | "table-md"
  | "table-lg"
  | "table-xl";

export interface IBuilderItemBase {
  id: string;
}

export interface IBuilderItemCollapse extends IBuilderItemBase {
  type: "collapse";
  entity: "one" | "multiple";
  view?:
    | "accordion-simple"
    | "accordion-with-arrows"
    | "accordion-with-plus-minus"
    | "accordion-tight";
  content: {
    id: string;
    title: string;
    text: string;
  }[];
}

export interface IBuilderItemAvatar extends IBuilderItemBase {
  type: "avatar";
  content: {
    id: string;
    image: string;
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    mask?: Mask;
    rounded?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
    hasRing?: boolean;
    ringColor?: string;
    hasPresenceIndicator?: boolean;
  }[];
}

export interface IBuilderItemBadge extends IBuilderItemBase {
  type: "badge";
  content: {
    id: string;
    text?: string;
    icon?: JSX.Element;
    size?: BadgeSize[];
    badge?: Badge;
  }[];
}

export interface IBuilderItemCard extends IBuilderItemBase {
  type: "card";
  content: {
    id: string;
    title: string;
    text: string;
    image?: string;
    revert?: boolean;
    size?: CardSize;
    badge?: IBuilderItemBadge[];
    link?: {
      text: string;
      href: string;
    };
    textColor?: string;
    backgroundColor?: string;
  }[];
}

export interface IBuilderItemCarousel extends IBuilderItemBase {
  type: "carousel";
  orientation?: "carousel-horizontal" | "carousel-vertical";
  content: {
    id: string;
    image: string;
  }[];
}

export interface IBuilderItemChat extends IBuilderItemBase {
  type: "chat";
  content: {
    id: string;
    avatar?: string;
    time?: string;
    status?: string;
    text: string;
    position?: "left" | "right";
    variant?: ChatBubble;
  }[];
}

export interface IBuilderItemDiff extends IBuilderItemBase {
  type: "diff";
  entity: "text" | "image";
  content: {
    leftImage?: string;
    rightImage?: string;
    text?: string;
    textColor?: string;
    backgroundColor?: string;
    aspectRatio?: [number, number];
  };
}

export interface IBuilderItemHoverGallery extends IBuilderItemBase {
  type: "hover-gallery";
  content: {
    id: string;
    image: string;
  }[];
  title?: string;
  text?: string;
  textColor?: string;
  backgroundColor?: string;
}

export interface IBuilderItemKbd extends IBuilderItemBase {
  type: "kbd";
  content: {
    id: string;
    kbdText?: string;
    text?: string;
    size?: KDBSize;
  }[];
}

export interface IBuilderItemList extends IBuilderItemBase {
  type: "list";
  listTitle?: string;
  content: {
    id: string;
    number?: string;
    image?: string;
    title?: string;
    subtitle?: string;
    text?: string;
  }[];
}

export interface IBuilderItemStats extends IBuilderItemBase {
  type: "stats";
  content: {
    title?: string;
    value?: string;
    description?: string;
    icon?: JSX.Element;
    orientation?: "stats-horizontal" | "stats-vertical";
  }[];
}

export interface IBuilderItemStatus extends IBuilderItemBase {
  type: "status";
  content: {
    id: string;
    text?: string;
    size?: StatusSize;
    status?: Status;
  }[];
}

export interface IBuilderItemTable extends IBuilderItemBase {
  type: "table";
  content: {
    id: string;
    headers: {
      id: string;
      text?: string;
    }[];
    rows: {
      id: string;
      columns: {
        id: string;
        text?: string;
      }[];
    }[];
  };
}

export interface IBuilderItemTimeline extends IBuilderItemBase {
  type: "timeline";
  orientation?: "timeline-horizontal" | "timeline-vertical";
  content: {
    id: string;
    period?: string;
    title?: string;
    text?: string;
  }[];
}

export interface IBuilderItemLink extends IBuilderItemBase {
  type: "link";
  content: string;
}

export interface IBuilderItemSteps extends IBuilderItemBase {
  type: "steps";
  content: string;
}

export interface IBuilderItemTabs extends IBuilderItemBase {
  type: "tabs";
  content: string;
}

export interface IBuilderItemAlert extends IBuilderItemBase {
  type: "alert";
  content: string;
}

export interface IBuilderItemLoading extends IBuilderItemBase {
  type: "loading";
  content: string;
}

export interface IBuilderItemRadialProgress extends IBuilderItemBase {
  type: "radial-progress";
  content: string;
}

export interface IBuilderItemSkeleton extends IBuilderItemBase {
  type: "skeleton";
  content: string;
}

export interface IBuilderItemToast extends IBuilderItemBase {
  type: "toast";
  content: string;
}

export interface IBuilderTooltip extends IBuilderItemBase {
  type: "tooltip";
  content: string;
}

export interface IBuilderDivider extends IBuilderItemBase {
  type: "divider";
  content: string;
}

export interface IBuilderDrawer extends IBuilderItemBase {
  type: "drawer";
  content: string;
}

export interface IBuilderFooter extends IBuilderItemBase {
  type: "footer";
  content: string;
}

export interface IBuilderHero extends IBuilderItemBase {
  type: "hero";
  content: string;
}

export interface IBuilderIndicator extends IBuilderItemBase {
  type: "indicator";
  content: string;
}

export interface IBuilderMask extends IBuilderItemBase {
  type: "mask";
  content: string;
}

export interface IBuilderStack extends IBuilderItemBase {
  type: "stack";
  content: string;
}

export interface IBuilderMockupBrowser extends IBuilderItemBase {
  type: "mockup-browser";
  content: string;
}

export interface IBuilderMockupPhone extends IBuilderItemBase {
  type: "mockup-phone";
  content: string;
}

export interface IBuilderMockupWindow extends IBuilderItemBase {
  type: "mockup-window";
  content: string;
}

export type IBuilderItem =
  | IBuilderItemCollapse
  | IBuilderItemAvatar
  | IBuilderItemBadge
  | IBuilderItemCard
  | IBuilderItemCarousel
  | IBuilderItemChat
  | IBuilderItemCollapse
  | IBuilderItemDiff
  | IBuilderItemHoverGallery
  | IBuilderItemKbd
  | IBuilderItemList
  | IBuilderItemStats
  | IBuilderItemStatus
  | IBuilderItemTable
  | IBuilderItemTimeline
  | IBuilderItemLink
  | IBuilderItemSteps
  | IBuilderItemTabs
  | IBuilderItemAlert
  | IBuilderItemLoading
  | IBuilderItemRadialProgress
  | IBuilderItemSkeleton
  | IBuilderItemToast
  | IBuilderTooltip
  | IBuilderDivider
  | IBuilderDrawer
  | IBuilderFooter
  | IBuilderHero
  | IBuilderIndicator
  | IBuilderMask
  | IBuilderStack
  | IBuilderMockupBrowser
  | IBuilderMockupPhone
  | IBuilderMockupWindow;

export type ContentAlignment = "left" | "center" | "right";
export type Margin = [number, number, number, number];
export interface IBackgroundColor {
  color: string;
  opacity: number;
}
export type BackgroundPosition =
  | "center"
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top left"
  | "top right"
  | "bottom left"
  | "bottom right";
export type BackgroundSize = "cover" | "contain" | "auto" | string;

export interface IBackgroundImage {
  image: string;
  position: BackgroundPosition;
  size: BackgroundSize;
}

export type Background = IBackgroundColor | IBackgroundImage;

export interface IBuilderItemContainer extends IBuilderItemBase {
  type: "container";
  contentAlignment: ContentAlignment;
  margin: Margin;
  background: Background;
  content: string;
}

export interface IBuilderItemFlex extends IBuilderItemBase {
  type: "flex";
  content: string;
  margin: Margin;
  background: Background;
}

export interface IBuilderItemGrid extends IBuilderItemBase {
  type: "grid";
  content: string;
  margin: Margin;
  background: Background;
}
