"use client";

import { useState } from "react";
import Shell from "@/components/workspace/Shell";

export default function WorkspacePage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("assembly");

  return (
    <Shell
      selectedId={selectedId}
      onSelect={setSelectedId}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    />
  );
}
