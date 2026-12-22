import Link from "next/link";
import { ModeToggle } from "../mode-toggle";
import { SidebarTrigger } from "../ui/sidebar";
import { Button } from "../ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { GithubIcon } from "@hugeicons/core-free-icons";
import { Search, Sparkles } from "lucide-react";

type Props = {
  showToggle?: boolean;
  showSidebarToggle?: boolean;
};
export function SiteHeader(props: Props) {
  return (
    <div className="flex flex-row items-center justify-between gap-2">
      {props.showSidebarToggle && <SidebarTrigger />}
      <div className="flex flex-row items-center gap-2">
        {props.showToggle && <ModeToggle />}
        <Link href={"https://github.com/leontm-dev/comp-finder"}>
          <Button variant={"link"} size={"icon-lg"}>
            <HugeiconsIcon icon={GithubIcon} />
          </Button>
        </Link>
        <Link href={"/trending"}>
          <Button variant={"secondary"}>
            <Sparkles /> Trending
          </Button>
        </Link>
        <Link href={"/find"}>
          <Button variant={"default"}>
            <Search /> Find
          </Button>
        </Link>
      </div>
    </div>
  );
}
