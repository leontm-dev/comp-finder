import { Metadata } from "next";
import { useQueryState } from "nuqs";
import React from "react";

export const metadata: Metadata = {
  title: "Teams",
};

export default async function TeamOverviewPageServer() {
  const [teams, setTeams] = React.useState<[]>([]);
  const [search, setSearch] = useQueryState("q", { defaultValue: "" });

  const filteredTeams = React.useMemo(() => {
    return teams;
  }, [search, teams]);
  return (
    <main className="flex h-screen max-w-full flex-row items-center">
      <div className="flex flex-row gap-0">
        {filteredTeams.map((team) => (
          <div></div>
        ))}
      </div>
    </main>
  );
}
