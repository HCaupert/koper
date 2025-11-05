import { useMutation } from "convex/react";
import { api, type Id } from "@/lib/api";
import { useUser } from "@/lib/use-user";

export function useVote(entryId: Id<"entry">) {
  const user = useUser();
  const mutate = useMutation(api.entry.vote);

  return (value: number | string) =>
    mutate({
      entryId,
      value: "" + value,
      userId: user.id,
      userName: user.name,
    });
}
