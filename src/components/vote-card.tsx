import type { Vote } from "@/lib/vote/types";
import { cn } from "@/lib/utils";

export function VoteCard({ vote: { value, _id, userName } }: { vote: Vote }) {
  const hidden = value === undefined;

  return (
    <div key={_id} className={cn("flex flex-col items-center gap-2")}>
      <div
        className={cn(
          "bg-primary/50 flex h-24 w-16 items-center justify-center rounded text-3xl font-medium transition-all transform-3d",
          hidden && "rotate-y-180",
          !hidden && "duration-1000",
        )}
      >
        <div className="bg-card flex h-full w-full items-center justify-center rounded border backface-hidden">
          {value}
        </div>
      </div>
      {userName}
    </div>
  );
}
