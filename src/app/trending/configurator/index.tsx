import { SideHeader } from "@/components/base-layout/side-header";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Heart } from "lucide-react";
import Link from "next/link";

type Props = {};
export function TrendingConfigurator(props: Props) {
  return (
    <Sidebar>
      <SideHeader text="Trending" />
      <SidebarContent>
        <form className="m-2 flex flex-col gap-2">
          <h2 className="decoration-primary text-sm underline">
            Customize your query
          </h2>
        </form>
      </SidebarContent>
      <SidebarFooter>
        <p className="flex flex-row items-center gap-2 text-xs">
          Made with <Heart className="size-4 fill-pink-700" /> by{" "}
          <Link href={"https://github.com/leontm-dev"}>LeonTM</Link>
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
