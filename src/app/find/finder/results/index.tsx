import { Accordion } from "@/components/ui/accordion";
import { Spinner } from "@/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { type FinderResult } from "@/services/finder/types/result.types";
import { CompResult } from "@/types/result.type";
import { useQueryState } from "nuqs";
import { DisplayFinderResultsByEvent } from "./display-by-event";
import { DisplayFinderResultsByMap } from "./display-by-map";

type Props = {
  loading: boolean;
  results: FinderResult | null | undefined;
  agents: { name: string; icon: string }[];
  maps: { name: string; icon: string }[];
  selectedAgents: string[];
};
export function FinderResultsDisplay(props: Props) {
  const [display, setDisplay] = useQueryState("display", {
    defaultValue: "events",
  });
  return (
    <div className="flex h-full w-full flex-col gap-2">
      {!props.results ||
        (props.results.numberOfResults === 0 && (
          <div className="flex h-full w-full flex-col items-center justify-center">
            {props.loading && <Spinner className="text-primary" />}
            {!props.loading && (
              <p className="text-primary italic">
                Currently there are no results to display, maybe adjust the
                query
              </p>
            )}
          </div>
        ))}
      {props.results && props.results.numberOfResults !== 0 && (
        <>
          <div className="border-muted flex flex-row flex-wrap items-center justify-between border p-2">
            <p className="text-muted-foreground text-sm">Sort by</p>
            <ToggleGroup
              value={[display]}
              onValueChange={(groupValue) => setDisplay(groupValue[0])}
              variant={"outline"}
            >
              <ToggleGroupItem value="events">Event</ToggleGroupItem>
              <ToggleGroupItem value="maps">Map</ToggleGroupItem>
              <ToggleGroupItem value="teams">Teams</ToggleGroupItem>
              <ToggleGroupItem value="comps">Comps</ToggleGroupItem>
            </ToggleGroup>
          </div>
          {props.results && props.results.numberOfResults !== 0 && (
            <>
              {display === "events" && (
                <DisplayFinderResultsByEvent
                  selectedAgents={props.selectedAgents}
                  agents={props.agents}
                  results={props.results?.byEvent}
                />
              )}
              {display === "maps" && (
                <DisplayFinderResultsByMap
                  selectedAgents={props.selectedAgents}
                  agents={props.agents}
                  results={props.results?.byMap}
                  maps={props.maps}
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
