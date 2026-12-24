import {
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ResultsByEvent } from "@/services/discover/find/types/result.types";
import Image from "next/image";
import { FinderResultEntry } from "./entry";
import { Badge } from "@/components/ui/badge";

type Props = {
  results: ResultsByEvent;
  selectedAgents: string[];
  agents: { name: string; icon: string }[];
  maps: { name: string; icon: string }[];
};
export function DisplayFinderResultsByEvent(props: Props) {
  return (
    <Accordion
      multiple
      defaultValue={[
        Object.keys(props.results).sort((a, b) => parseInt(b) - parseInt(a))[0],
      ]}
    >
      {Object.entries(props.results)
        .sort((a, b) => parseInt(b[0]) - parseInt(a[0]))
        .sort((a, b) => b[1].length - a[1].length)
        .map((event) => {
          const entries = event[1];
          return (
            <AccordionItem key={event[0]} value={event[0]}>
              <AccordionTrigger>
                <div className="flex flex-row items-center gap-1">
                  {entries[0].event.iconUrl && (
                    <Image
                      src={entries[0].event.iconUrl}
                      height={30}
                      width={30}
                      alt=""
                    />
                  )}
                  <p className="text-muted-foreground text-sm">
                    {entries[0].event.title}
                  </p>
                  <Badge>{entries.filter((r) => r.won).length} Wins</Badge>
                  <Badge variant={"secondary"}>
                    {entries.filter((r) => !r.won).length} Losses
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent className={"flex flex-col gap-4"}>
                {entries.map((entry) => (
                  <FinderResultEntry
                    selectedAgents={props.selectedAgents}
                    agents={props.agents}
                    key={JSON.stringify(entry)}
                    maps={props.maps}
                    entry={entry}
                    hideEvent
                  />
                ))}
              </AccordionContent>
            </AccordionItem>
          );
        })}
    </Accordion>
  );
}
