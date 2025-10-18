import { CircleX, Save } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

import { Button } from "./ui/button";

interface ISaveCancelButtonsProps {
  propsCancelButton?: ButtonHTMLAttributes<HTMLButtonElement>;
  propsSaveButton?: ButtonHTMLAttributes<HTMLButtonElement>;

  onCloseButtonClick?: () => void;
  onSaveButtonClick?: () => void;
}

const SaveCancelButtons = ({
  propsCancelButton,
  propsSaveButton,

  onCloseButtonClick,
  onSaveButtonClick,
}: ISaveCancelButtonsProps) => {
  return (
    <div className="flex w-full flex-row gap-2 p-4">
      <Button
        className="flex-1"
        variant="outline"
        onClick={onCloseButtonClick}
        {...propsCancelButton}
      >
        Cancel <CircleX />
      </Button>

      <Button
        className="flex-1"
        onClick={onSaveButtonClick}
        {...propsSaveButton}
      >
        Save <Save />
      </Button>
    </div>
  );
};

export default SaveCancelButtons;
