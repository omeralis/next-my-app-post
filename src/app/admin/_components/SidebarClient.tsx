"use client";
import { useUserStore } from "@/store/user-store";
import { useEffect, useState } from "react";

export default function SidebarClient({
  initialName,
}: {
  initialName: string | null;
}) {
  function useHasHydrated() {
    const [hydrated, setHydrated] = useState(false);
    useEffect(() => setHydrated(true), []);
    return hydrated;
  }

  const hydrated = useHasHydrated();
  const name = useUserStore((s) => s.name);
  const setName = useUserStore((s) => s.setName);

  useEffect(() => {
    if (initialName && !name) setName(initialName);
  }, [initialName, name, setName]);

  if (!hydrated) {
    return (
      <aside className="p-4 border-r min-w-56">
        <div className="text-sm text-gray-500">Loading…</div>
      </aside>
    );
  }

  return (
    <div>
      <aside className="p-4 border-r min-w-56 space-y-2">
        <div className="text-lg font-semibold">{name || "ضيف"}</div>
        {/* روابطك… */}
      </aside>
    </div>
  );
}
