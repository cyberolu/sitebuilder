"use client";

import { useState } from "react";
import LeftSidebar from "./LeftSidebar";
import RightPanel from "./RightPanel";
import PreviewFrame from "./PreviewFrame";

export default function NewEditorPage() {
  const [selectedElement, setSelectedElement] = useState<string | null>(null);

  return (
    <main className="flex h-screen overflow-hidden bg-gray-100">

      {/* LEFT SIDEBAR */}
      <LeftSidebar
        onSelect={(value) => setSelectedElement(value)}
      />

      {/* PREVIEW (CENTER) */}
      <div className="flex-1 bg-white border-x border-gray-300">
        <PreviewFrame
          selectedElement={selectedElement}
          onSelect={(value) => setSelectedElement(value)}
        />
      </div>

      {/* RIGHT PANEL */}
      <RightPanel selectedElement={selectedElement} />
    </main>
  );
}
