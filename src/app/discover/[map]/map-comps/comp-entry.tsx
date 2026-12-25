import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { decodeKAYO } from "@/lib/agent";
import { DiscoverableComp } from "@/services/discover/types/discovery.types";
import Image from "next/image";
import Link from "next/link";

type Props = {
  comp: DiscoverableComp;
  agents: { name: string; icon: string }[];
};
export function DiscoverableCompEntry(props: Props) {
  return (
    <div className="border-muted flex flex-col gap-2 border p-2">
      <div className="flex flex-row flex-wrap items-center justify-between gap-2">
        <div className="flex flex-row items-center gap-2">
          {props.comp.agents
            .sort()
            .map((agent) => decodeKAYO(agent.toLowerCase()))
            .map((a) => {
              const agent = props.agents.find(
                (e) => e.name.toLowerCase() === a.toLowerCase(),
              );
              if (!agent) return <></>;

              return (
                <Image
                  className="bg-muted p-1"
                  src={agent.icon}
                  alt=""
                  height={60}
                  width={60}
                />
              );
            })}
        </div>
        <div className="flex flex-row items-center gap-2">
          <Badge>{props.comp.wins} Wins</Badge>
          <Badge variant={"secondary"}>
            {props.comp.entries.length - props.comp.wins} Losses
          </Badge>
        </div>
      </div>
      <div className="flex flex-col gap-0">
        <p className="text-muted-foreground text-xs italic">Teams:</p>
        <div className="flex flex-row flex-wrap items-center gap-1">
          {props.comp.teams.map((team) => (
            <Tooltip key={team.name}>
              <TooltipTrigger
                render={
                  <Image
                    className="bg-muted size-8 p-px"
                    src={team.iconUrl}
                    alt={team.name}
                    height={20}
                    width={20}
                  />
                }
              ></TooltipTrigger>
              <TooltipContent>{team.name}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
      <Link
        target="_blank"
        href={`/find?agents=${props.comp.agents.join(",")}`}
      >
        <Button>Open with find</Button>
      </Link>
    </div>
  );
}
