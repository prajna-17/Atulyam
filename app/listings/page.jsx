import { Suspense } from "react";
import ListingsClient from "./ListingsClient";

export default function ListingsPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading...</div>}>
      <ListingsClient />
    </Suspense>
  );
}
