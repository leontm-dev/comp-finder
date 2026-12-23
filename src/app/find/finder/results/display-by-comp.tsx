import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ResultsByComp,
  ResultsByMap,
} from "@/services/finder/types/result.types";
import { FinderResultEntry } from "./entry";
import Image from "next/image";
import { decodeKAYO } from "@/lib/agent";
import cn from "cnfast";
import { Badge } from "@/components/ui/badge";

type Props = {
  results: ResultsByComp;
  selectedAgents: string[];
  agents: { name: string; icon: string }[];
  maps: { name: string; icon: string }[];
};
export function DisplayFinderResultsByComp(props: Props) {
  return (
    <Accordion multiple defaultValue={[Object.keys(props.results)[0]]}>
      {Object.entries(props.results)
        .sort((a, b) => b[1].entries.length - a[1].entries.length)
        .map((entry) => {
          const data = entry[1];
          return (
            <AccordionItem key={entry[0]} value={entry[0]}>
              <AccordionTrigger>
                <div className="flex w-full flex-row flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-row items-center gap-1">
                    {data.agents
                      .sort()
                      .map((agent) => decodeKAYO(agent.toLowerCase()))
                      .map((agent) => (
                        <div
                          key={agent}
                          className={cn(
                            "flex aspect-square h-full items-center justify-center",
                            props.selectedAgents.includes(
                              agent.toLowerCase(),
                            ) && "bg-primary",
                            !props.selectedAgents.includes(
                              agent.toLowerCase(),
                            ) && "bg-muted",
                          )}
                        >
                          <Image
                            src={
                              props.agents.find(
                                (a) =>
                                  a.name.toLowerCase() === agent.toLowerCase(),
                              )?.icon ?? ""
                            }
                            width={50}
                            height={50}
                            alt=""
                            className="p-1"
                          />
                        </div>
                      ))}
                  </div>
                  <div className="flex flex-row items-center gap-1">
                    <Badge>{data.wins} Wins</Badge>
                    <Badge variant={"secondary"}>
                      {data.entries.length - data.wins} Losses
                    </Badge>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className={"relative flex flex-col gap-4"}>
                <div className="flex flex-col gap-0">
                  <p className="text-muted-foreground text-xs leading-tight italic">
                    Teams:
                  </p>
                  <div className="flex flex-row flex-wrap items-center gap-1">
                    {data.teams.map((team) => (
                      <Image
                        src={team.iconUrl}
                        alt=""
                        key={team.name}
                        height={30}
                        width={30}
                        className="bg-muted size-6 p-0.5"
                      />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-0">
                  <p className="text-muted-foreground text-xs leading-tight italic">
                    Patches:
                  </p>
                  <div className="flex flex-row flex-wrap items-center gap-1">
                    {data.patches
                      .sort((a, b) => b - a)
                      .map((patch) => (
                        <Badge variant={"outline"} key={patch.toString()}>
                          {patch.toFixed(2)}
                        </Badge>
                      ))}
                  </div>
                </div>
                {data.entries.map((subEntry) => (
                  <FinderResultEntry
                    selectedAgents={props.selectedAgents}
                    agents={props.agents}
                    maps={props.maps}
                    key={JSON.stringify(subEntry)}
                    entry={subEntry}
                    hideMap
                  />
                ))}
              </AccordionContent>
            </AccordionItem>
          );
        })}
    </Accordion>
  );
}
