import Link from "next/link";
import { SidebarHeader } from "../ui/sidebar";
import { Black_Ops_One } from "next/font/google";
import cn from "cnfast";

type Props = {
  text?: string;
};
const blackOpsOne = Black_Ops_One({ weight: "400" });
export function SideHeader(props: Props) {
  return (
    <SidebarHeader>
      {props.text ? (
        <div className="flex flex-col gap-0.5">
          <h2
            className={cn(
              blackOpsOne.className,
              "text-2xl font-bold hover:cursor-pointer",
            )}
          >
            {props.text}
          </h2>
          <p className="text-xs italic">comp-finder by LeonTM</p>
        </div>
      ) : (
        <Link href={"/"}>
          <h2
            className={cn(
              blackOpsOne.className,
              "text-2xl font-bold hover:cursor-pointer",
            )}
          >
            comp finder
          </h2>
        </Link>
      )}
    </SidebarHeader>
  );
}
