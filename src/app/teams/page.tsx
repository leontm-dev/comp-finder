import { Metadata } from "next";
import { useQueryState } from "nuqs";
import React from "react";

export const metadata: Metadata = {
  title: "Teams",
};

export default async function TeamOverviewPageServer() {
  return (
    <main className="flex h-screen max-w-full flex-row items-center"></main>
  );
}
