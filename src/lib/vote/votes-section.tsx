import { Button } from "@/components/ui/button";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import type { Entry } from "@/lib/vote/types";
import { useUpdateEntry } from "@/lib/vote/use-update-entry";
import { VoteCard } from "@/components/vote-card";

export function VotesSection({
  entry: { revealed, votes, _id },
}: {
  entry: Entry;
}) {
  const updateEntry = useUpdateEntry(_id);

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4">
      <div className="grid grid-cols-3 gap-20">
        {votes.map((vote) => (
          <VoteCard vote={vote} key={vote._id} />
        ))}
      </div>
      <Button
        variant="secondary"
        onClick={() => updateEntry({ revealed: !revealed })}
      >
        {revealed ? (
          <>
            Hide <EyeOffIcon />
          </>
        ) : (
          <>
            Reveal <EyeIcon />
          </>
        )}
      </Button>
    </div>
  );
}
