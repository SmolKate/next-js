import { trpc } from "@/shared/api";

type CancelEventButtonProps = {
  eventId: number;
  onSuccess?: () => void;
};

export const CancelEventButton = ({
  eventId,
  onSuccess,
}: CancelEventButtonProps) => {
  const { mutate } = trpc.event.cancel.useMutation({ onSuccess });

  const handleClick = () => {
    mutate({ id: eventId });
  };

  return (
    <button
      className="h-10 px-6 font-semibold rounded-md bg-red-700 text-white"
      onClick={handleClick}
    >
      Отменить
    </button>
  );
};
