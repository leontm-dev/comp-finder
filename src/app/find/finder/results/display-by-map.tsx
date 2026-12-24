import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ResultsByMap } from "@/services/discover/find/types/result.types";
import { FinderResultEntry } from "./entry";
import Image from "next/image";
import { Black_Ops_One } from "next/font/google";
import cn from "cnfast";

type Props = {
  results: ResultsByMap;
  selectedAgents: string[];
  agents: { name: string; icon: string }[];
  maps: { name: string; icon: string }[];
};
const blackOpsOne = Black_Ops_One({ weight: "400" });

export function DisplayFinderResultsByMap(props: Props) {
  return (
    <Accordion multiple defaultValue={[Object.keys(props.results)[0]]}>
      {Object.entries(props.results)
        .sort((a, b) => b[1].length - a[1].length)
        .map((map) => {
          const entries = map[1];
          const mapEntry = props.maps.find(
            (m) => m.name.toLowerCase() === map[0],
          );
          if (!mapEntry) return <></>;
          return (
            <AccordionItem key={map[0]} value={map[0]}>
              <AccordionTrigger>
                <Image
                  src={mapEntry.icon}
                  height={100}
                  width={200}
                  className="h-15"
                  alt=""
                />
                <p
                  className={cn(
                    "absolute left-2 text-xl font-bold text-white",
                    blackOpsOne.className,
                  )}
                >
                  {map[0].toUpperCase()}
                </p>
              </AccordionTrigger>
              <AccordionContent className={"flex flex-col gap-4"}>
                {entries.map((entry) => (
                  <FinderResultEntry
                    selectedAgents={props.selectedAgents}
                    agents={props.agents}
                    maps={props.maps}
                    key={JSON.stringify(entry)}
                    entry={entry}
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
