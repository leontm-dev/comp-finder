"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { useIsMobile } from "@/hooks/is-mobile";
import { decodeKAYO } from "@/lib/agent";
import { cn } from "cnfast";
import { ClockArrowUp, MonitorPlay } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ResultEntry } from "@/services/finder/types/result.types";

type Props = {
  entry: ResultEntry;
  selectedAgents: string[];
  agents: { name: string; icon: string }[];
  maps: { name: string; icon: string }[];
  hideEvent?: boolean;
  hideMap?: boolean;
};

export function FinderResultEntry(props: Props) {
  const isMobile = useIsMobile();
  const map = props.maps.find(
    (m) => m.name.toLowerCase() === props.entry.map.toLowerCase(),
  );
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-row items-center justify-between gap-2">
        <div className="flex flex-row items-end gap-2">
          {props.entry.team.iconUrl && (
            <div className="bg-muted flex aspect-square size-20 h-full shrink-0 flex-col gap-2">
              <Image
                src={props.entry.team.iconUrl}
                width={100}
                height={100}
                alt=""
                className="p-2"
              />
            </div>
          )}
          <div className="flex h-full w-full flex-col items-start justify-end-safe gap-0">
            <p className="text-xs leading-0">{props.entry.team.name}</p>
            <div className="flex h-14 shrink-0 flex-row items-center gap-2">
              {props.entry.agents
                .sort()
                .map((agent) => decodeKAYO(agent.toLowerCase()))
                .map((agent) => (
                  <div
                    key={agent}
                    className={cn(
                      "flex aspect-square h-full items-center justify-center",
                      props.selectedAgents.includes(agent.toLowerCase()) &&
                        "bg-primary",
                      !props.selectedAgents.includes(agent.toLowerCase()) &&
                        "bg-muted",
                    )}
                  >
                    <Image
                      src={
                        props.agents.find(
                          (a) => a.name.toLowerCase() === agent.toLowerCase(),
                        )?.icon ?? ""
                      }
                      width={100}
                      height={100}
                      alt=""
                      className="p-1"
                    />
                  </div>
                ))}
            </div>
          </div>
        </div>
        <p className="text-muted-foreground text-sm italic">vs.</p>
        {props.entry.enemy && (
          <div className="flex flex-row items-end gap-2">
            <div className="flex h-full w-full flex-col items-end justify-end-safe gap-0">
              <p className="text-xs leading-0">{props.entry.enemy.name}</p>
              <div className="flex h-14 shrink-0 flex-row items-center gap-2">
                {props.entry.enemy.agents
                  .sort()
                  .map((agent) => decodeKAYO(agent.toLowerCase()))
                  .map((agent) => (
                    <div
                      key={agent}
                      className={cn(
                        "bg-muted flex aspect-square h-full items-center justify-center",
                      )}
                    >
                      <Image
                        src={
                          props.agents.find(
                            (a) => a.name.toLowerCase() === agent.toLowerCase(),
                          )?.icon ?? ""
                        }
                        width={100}
                        height={100}
                        alt=""
                        className="p-1"
                      />
                    </div>
                  ))}
              </div>
            </div>
            {props.entry.enemy.iconUrl && (
              <div className="bg-muted flex aspect-square size-20 h-full shrink-0 flex-col gap-2">
                <Image
                  src={props.entry.enemy.iconUrl}
                  width={100}
                  height={100}
                  alt=""
                  className="p-2"
                />
              </div>
            )}
          </div>
        )}
      </div>
      <div className="flex flex-row flex-wrap items-center gap-2">
        {!props.hideEvent && (
          <div className="flex h-5 flex-row items-center gap-1">
            {props.entry.event.iconUrl && (
              <Image
                src={props.entry.event.iconUrl}
                height={20}
                width={20}
                alt=""
                className="bg-muted p-px"
              />
            )}
            <p className="text-muted-foreground text-xs text-nowrap no-underline! decoration-0!">
              {props.entry.event.title}
            </p>
          </div>
        )}
        {!props.hideMap && map && (
          <div className="flex flex-row items-center gap-1">
            <Image
              src={map.icon}
              alt=""
              height={40}
              width={100}
              className="h-6"
            />
            {props.entry.map.charAt(0).toUpperCase() + props.entry.map.slice(1)}
          </div>
        )}
        <Badge variant={props.entry.won ? "default" : "outline"}>
          {props.entry.won ? "Win" : "Lose"}
        </Badge>
        {props.entry.patch && (
          <Badge variant={"outline"}>
            <ClockArrowUp />
            {props.entry.patch.toFixed(2)}
          </Badge>
        )}
        {props.entry.vod && URL.canParse(props.entry.vod) && (
          <Link href={new URL(props.entry.vod)}>
            <Badge variant={"secondary"}>
              <MonitorPlay /> Vod
            </Badge>
          </Link>
        )}
        <Link target="_blank" href={new URL(props.entry.url)}>
          <Badge variant={"link"}>Visit</Badge>
        </Link>
      </div>
    </div>
  );
}
