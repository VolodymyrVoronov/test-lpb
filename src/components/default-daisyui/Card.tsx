import { memo } from "react";

import { cn } from "@/lib/utils";
import { type IBuilderItemCard } from "@/types";

const Card = ({ content }: IBuilderItemCard) => {
  return content.map((item) => {
    const {
      id,
      title,
      text,
      image,
      revert,
      size,
      link,
      textColor,
      backgroundColor,
    } = item;

    console.log(textColor);
    console.log(backgroundColor);

    if (revert) {
      return (
        <div
          key={id}
          className={cn("card w-96 shadow-sm", size)}
          style={{
            color: `rgb(${textColor})`,
            backgroundColor: `rgb(${backgroundColor})`,
          }}
        >
          <div className="card-body">
            <h2 className="card-title">{title}</h2>

            <p>{text}</p>

            {link?.text && link?.href ? (
              <div className="card-actions justify-end">
                <button className="btn btn-primary" type="button">
                  <a
                    href={link?.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link?.text}
                  </a>
                </button>
              </div>
            ) : null}
          </div>

          {image ? (
            <figure>
              <img src={image} />
            </figure>
          ) : null}
        </div>
      );
    }

    return (
      <div
        key={id}
        className={cn("card w-96 shadow-sm", size)}
        style={{
          color: `rgb(${textColor})`,
          backgroundColor: `rgb(${backgroundColor})`,
        }}
      >
        {image ? (
          <figure>
            <img src={image} />
          </figure>
        ) : null}

        <div className="card-body">
          <h2 className="card-title">{title}</h2>

          <p>{text}</p>

          {link?.text && link?.href ? (
            <div className="card-actions justify-end">
              <button className="btn btn-primary" type="button">
                <a href={link?.href} target="_blank" rel="noopener noreferrer">
                  {link?.text}
                </a>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    );
  });
};

export default memo(Card);
