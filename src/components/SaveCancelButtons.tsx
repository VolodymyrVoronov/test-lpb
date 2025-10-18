import { CircleX, Save } from "lucide-react";

import { Button } from "./ui/button";

interface ISaveCancelButtonsProps {
  onCloseButtonClick?: () => void;
  onSaveButtonClick?: () => void;
}

const SaveCancelButtons = ({
  onCloseButtonClick,
  onSaveButtonClick,
}: ISaveCancelButtonsProps) => {
  return (
    <div className="flex w-full flex-row gap-2 p-4">
      <Button className="flex-1" variant="outline" onClick={onCloseButtonClick}>
        Cancel <CircleX />
      </Button>
      <Button className="flex-1" onClick={onSaveButtonClick}>
        Save <Save />
      </Button>
    </div>
  );
};

export default SaveCancelButtons;
