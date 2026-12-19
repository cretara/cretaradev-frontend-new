import React from "react";
import Body from "@/components/Body";
import { Analytics } from "@vercel/analytics/next";

export default function CretaraDev() {
  return (
    <div id={"mainCretaraDev"}>
      <Body />
      <Analytics />
    </div>
  );
}
