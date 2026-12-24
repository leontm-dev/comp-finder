import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ResultsByTeam } from "@/services/discover/find/types/result.types";
import { FinderResultEntry } from "./entry";
import Image from "next/image";
import React from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search, X } from "lucide-react";

type Props = {
  results: ResultsByTeam;
  selectedAgents: string[];
  agents: { name: string; icon: string }[];
  maps: { name: string; icon: string }[];
};
export function DisplayFinderResultsByTeam(props: Props) {
  const [search, setSearch] = React.useState<string>("");
  const filteredResults: ResultsByTeam = React.useMemo(() => {
    return Object.fromEntries(
      Object.entries(props.results).filter((entry) =>
        entry[0].includes(search),
      ),
    );
  }, [search]);
  return (
    <div className="flex flex-col gap-4">
      <InputGroup>
        <InputGroupAddon align={"inline-start"}>
          <Search />
        </InputGroupAddon>
        <InputGroupInput
          type="text"
          defaultValue={search}
          onChange={(ev) => setSearch(ev.target.value)}
          placeholder="Search for teams"
        />
        {search.length > 0 && (
          <InputGroupAddon align={"inline-end"}>
            <InputGroupButton onClick={() => setSearch("")}>
              <X />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      <Accordion multiple defaultValue={[Object.keys(props.results)[0]]}>
        {Object.entries(filteredResults)
          .sort((a, b) => b[1].length - a[1].length)
          .map((map) => {
            const entries = map[1];
            return (
              <AccordionItem key={map[0]} value={map[0]}>
                <AccordionTrigger>
                  <div className="flex flex-row items-center gap-2">
                    <Image
                      src={entries[0].team.iconUrl}
                      height={100}
                      width={100}
                      className="bg-muted size-10 p-1"
                      alt=""
                    />
                    {entries[0].team.name}
                  </div>
                </AccordionTrigger>
                <AccordionContent className={"flex flex-col gap-4"}>
                  {entries.map((entry) => (
                    <FinderResultEntry
                      selectedAgents={props.selectedAgents}
                      agents={props.agents}
                      maps={props.maps}
                      key={JSON.stringify(entry)}
                      entry={entry}
                    />
                  ))}
                </AccordionContent>
              </AccordionItem>
            );
          })}
      </Accordion>
    </div>
  );
}
