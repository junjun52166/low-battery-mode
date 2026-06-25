import { Suspense } from "react";
import RescueClient from "./RescueClient";

export default function RescuePage() {
  return (
    <Suspense fallback={<div className="h-40" />}>
      <RescueClient />
    </Suspense>
  );
}
