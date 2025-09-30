export type Device = "mobile" | "tablet" | "desktop" | "full";

export interface IBuilderItemBase {
  id: string;
}

export interface IBuilderItemCollapse extends IBuilderItemBase {
  type: "collapse";
  content: string;
}

export interface IBuilderItemAvatar extends IBuilderItemBase {
  type: "avatar";
  content: string;
}

export interface IBuilderItemBadge extends IBuilderItemBase {
  type: "badge";
  content: string;
}

export interface IBuilderItemCard extends IBuilderItemBase {
  type: "card";
  content: string;
}

export interface IBuilderItemCarousel extends IBuilderItemBase {
  type: "carousel";
  content: string;
}

export interface IBuilderItemChat extends IBuilderItemBase {
  type: "chat";
  content: string;
}

export interface IBuilderItemCollapse extends IBuilderItemBase {
  type: "collapse";
  content: string;
}

export interface IBuilderItemDiff extends IBuilderItemBase {
  type: "diff";
  content: string;
}

export interface IBuilderItemHoverGallery extends IBuilderItemBase {
  type: "hover-gallery";
  content: string;
}

export interface IBuilderItemKbd extends IBuilderItemBase {
  type: "kbd";
  content: string;
}

export interface IBuilderItemList extends IBuilderItemBase {
  type: "list";
  content: string;
}

export interface IBuilderItemStats extends IBuilderItemBase {
  type: "stats";
  content: string;
}

export interface IBuilderItemStatus extends IBuilderItemBase {
  type: "status";
  content: string;
}

export interface IBuilderItemTable extends IBuilderItemBase {
  type: "table";
  content: string;
}

export interface IBuilderItemTimeline extends IBuilderItemBase {
  type: "timeline";
  content: string;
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
