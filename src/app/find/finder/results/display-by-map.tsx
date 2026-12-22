import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ResultsByMap } from "@/services/finder/types/result.types";
import { FinderResultEntry } from "./entry";

type Props = {
  results: ResultsByMap;
  selectedAgents: string[];
  agents: { name: string; icon: string }[];
  maps: { name: string; icon: string }[];
};
export function DisplayFinderResultsByMap(props: Props) {
  return (
    <Accordion multiple defaultValue={[Object.keys(props.results)[0]]}>
      {Object.entries(props.results).map((map) => {
        const entries = map[1];
        return (
          <AccordionItem key={map[0]} value={map[0]}>
            <AccordionTrigger>{map[0]}</AccordionTrigger>
            <AccordionContent className={"flex flex-col gap-4"}>
              {entries.map((entry) => (
                <FinderResultEntry
                  selectedAgents={props.selectedAgents}
                  agents={props.agents}
                  key={JSON.stringify(entry)}
                  entry={entry}
                />
              ))}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
