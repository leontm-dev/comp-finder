import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { type FinderResult } from "@/services/discover/find/types/result.types";
import { useQueryState } from "nuqs";
import { DisplayFinderResultsByEvent } from "./display-by-event";
import { DisplayFinderResultsByMap } from "./display-by-map";
import { DisplayFinderResultsByTeam } from "./display-by-team";
import { DisplayFinderResultsByComp } from "./display-by-comp";
import { CompFinderLoader } from "@/components/base-layout/loader";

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
    <div className="relative flex h-full flex-col gap-4">
      {(!props.results || props.results.numberOfResults === 0) && (
        <div className="flex h-full w-full flex-col items-center justify-center">
          {props.loading && (
            <CompFinderLoader className="text-primary size-20" />
          )}
          {!props.loading && (
            <p className="text-primary italic">
              Currently there are no results to display, maybe adjust the query
            </p>
          )}
        </div>
      )}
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
                  maps={props.maps}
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
              {display === "teams" && (
                <DisplayFinderResultsByTeam
                  selectedAgents={props.selectedAgents}
                  agents={props.agents}
                  maps={props.maps}
                  results={props.results.byTeam}
                />
              )}
              {display === "comps" && (
                <DisplayFinderResultsByComp
                  selectedAgents={props.selectedAgents}
                  agents={props.agents}
                  maps={props.maps}
                  results={props.results.byComp}
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
