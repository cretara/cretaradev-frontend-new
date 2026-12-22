import React from "react";
import Body from "@/components/Body";

// Rebuild daily so the career signal's "NOW" marker advances without a redeploy
export const revalidate = 86400;

export default function CretaraDev() {
  return (
    <div id={"mainCretaraDev"}>
      <Body />
    </div>
  );
}
