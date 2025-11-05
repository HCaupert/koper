import { Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery } from "convex/react";
import { api, type Id } from "@/lib/api";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";

export function EntriesList({ roomId }: { roomId: Id<"room"> }) {
  const entries = useQuery(api.entry.list, { roomId });
  const createEntryMutation = useMutation(api.entry.create);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6">
      <Button
        size="lg"
        variant="secondary"
        className="h-16"
        onClick={async () => {
          await createEntryMutation({ roomId, title: "" });
          return navigate({
            to: "/$roomId/{-$entryId}",
            params: { roomId, entryId: undefined },
          });
        }}
      >
        <PlusIcon />
        New
      </Button>
      {entries?.map((entry) => (
        <Link
          to="/$roomId/{-$entryId}"
          key={entry._id}
          params={{ roomId, entryId: entry._id }}
        >
          <Card>
            <CardHeader>
              <CardTitle>{entry.title}</CardTitle>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}
