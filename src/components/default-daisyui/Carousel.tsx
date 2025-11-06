import { memo } from "react";

import { type IBuilderItemCarousel } from "@/types";

const Carousel = ({ content }: IBuilderItemCarousel) => {
  return content.map((item) => {
    const { id, orientation, images } = item;

    if (orientation === "carousel-horizontal") {
      return (
        <div key={id} className="carousel rounded-box">
          {images.map(({ id, image }) => {
            return (
              <div key={id} className="carousel-item">
                <img src={image} />
              </div>
            );
          })}
        </div>
      );
    }

    return (
      <div key={id} className="carousel carousel-vertical rounded-box h-96">
        {images.map(({ id, image }) => {
          return (
            <div key={id} className="carousel-item h-full">
              <img src={image} />
            </div>
          );
        })}
      </div>
    );
  });
};

export default memo(Carousel);
