import type { IBuilderItemCollapse } from "@/types";

const Accordion = ({ view, content }: IBuilderItemCollapse) => {
  if (view === "accordion-simple") {
    return content.map((item, index) => {
      const { title, text } = item;

      return (
        <div
          key={item.id}
          className="bg-base-100 border-base-300 collapse border"
        >
          <input
            type="radio"
            name="my-accordion-1"
            defaultChecked={index === 0}
          />
          <div className="collapse-title font-semibold">{title}</div>
          <div className="collapse-content text-sm">
            <p>{text}</p>
          </div>
        </div>
      );
    });
  }

  if (view === "accordion-with-arrows") {
    return content.map((item, index) => {
      const { title, text } = item;

      return (
        <div
          key={item.id}
          className="collapse-arrow bg-base-100 border-base-300 collapse border"
        >
          <input
            type="radio"
            name="my-accordion-2"
            defaultChecked={index === 0}
          />
          <div className="collapse-title font-semibold">{title}</div>
          <div className="collapse-content text-sm">
            <p>{text}</p>
          </div>
        </div>
      );
    });
  }

  if (view === "accordion-with-plus-minus") {
    return content.map((item, index) => {
      const { title, text } = item;

      return (
        <div
          key={item.id}
          className="collapse-plus bg-base-100 border-base-300 collapse border"
        >
          <input
            type="radio"
            name="my-accordion-3"
            defaultChecked={index === 0}
          />
          <div className="collapse-title font-semibold">{title}</div>
          <div className="collapse-content text-sm">
            <p>{text}</p>
          </div>
        </div>
      );
    });
  }

  if (view === "accordion-tight") {
    return (
      <div className="join join-vertical bg-base-100">
        {content.map((item, index) => {
          const { title, text } = item;

          return (
            <div
              key={item.id}
              className="collapse-arrow join-item border-base-300 collapse border"
            >
              <input
                type="radio"
                name="my-accordion-4"
                defaultChecked={index === 0}
              />
              <div className="collapse-title font-semibold">{title}</div>
              <div className="collapse-content text-sm">
                <p>{text}</p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return null;
};

export default Accordion;
