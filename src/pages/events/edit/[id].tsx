import { EventForm, FormValues } from "@/features/create-event";
import { trpc } from "@/shared/api";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";

export default function EditEvent() {
  const router = useRouter();
  const session = useSession();

  const { data, isLoading } = trpc.event.findUnique.useQuery({
    id: Number(router.query.id),
  });

  const { mutate } = trpc.event.update.useMutation({
    onSuccess: () => {
      router.push(`/events/${Number(router.query.id)}`);
    },
  });

  if (isLoading) {
    return "Loading...";
  }

  if (session.status === "unauthenticated" || data?.authorId !== session.data?.user.id) {
    return "Forbidden";
  }

  if (!data) {
    return "No data";
  }

  const handleSubmit = (inputData: FormValues) => {
    const result = {
      ...data,
      ...inputData,
      id: Number(router.query.id),
    }
    mutate(result);
  };

  const eventDate = new Date(data.date)

  const initialState = {
    title: data.title,
    description: data.description,
    date: eventDate.toISOString().split('T')[0],
  }

  return <EventForm onSubmit={handleSubmit} initialState={initialState} isEditMode />;
}
