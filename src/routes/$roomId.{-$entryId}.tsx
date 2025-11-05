import { createFileRoute, Link } from "@tanstack/react-router";
import { H2 } from "@/components/typography";
import { EntryTitle } from "@/lib/vote/entry-title";
import { VotesSection } from "@/lib/vote/votes-section";
import { VoteToggles } from "@/lib/vote/vote-toggle";
import { useGetEntry } from "@/lib/vote/user-get-entry";
import { EntriesList } from "@/components/entries-list";

export const Route = createFileRoute("/$roomId/{-$entryId}")({
  component: EntryId,
});

function EntryId() {
  const { entryId, roomId } = Route.useParams();
  const entry = useGetEntry({ roomId, entryId });
  if (!entry) return null;

  return (
    <main className="flex w-full max-w-full flex-col gap-10 *:p-4 lg:grid lg:grid-cols-5 lg:*:not-first:p-10">
      <div className="hidden lg:block" />
      <div className="flex max-h-dvh min-h-dvh flex-col items-start justify-between lg:col-span-3">
        <div className="w-full">
          <Link
            to="/$roomId/{-$entryId}"
            params={{ roomId, entryId: undefined }}
          >
            <H2 className="text-muted-foreground text-left">
              {entry.room.name}
            </H2>
          </Link>
          <EntryTitle
            key={entry._id}
            entryId={entry._id}
            entryTitle={entry.title}
          />
        </div>

        <VotesSection entry={entry} />

        <VoteToggles entryId={entry._id} currentVote={entry.currentVote} />
      </div>
      <EntriesList roomId={entry.roomId} />
    </main>
  );
}
