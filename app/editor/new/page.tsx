"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import Modal from "@/components/ui/Modal";
import TemplatePicker from "@/editor/TemplatePicker";
import LeftSidebar from "@/editor/LeftSidebar";
import PreviewFrame from "@/editor/PreviewFrame";
import RightPanel from "@/editor/RightPanel";

export default function NewEditorPage() {
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(true);

  const router = useRouter();
  const searchParams = useSearchParams();

  const template = searchParams.get("template");

  return (
    <main className="flex h-screen overflow-hidden bg-gray-100">

      {/* LEFT SIDEBAR */}
      <LeftSidebar onSelect={setSelectedElement} />

      {/* PREVIEW FRAME */}
      <div className="flex-1 border-x border-gray-300 bg-white">
        <PreviewFrame
          selectedElement={selectedElement}
          onSelect={setSelectedElement}
          template={template}
        />
      </div>

      {/* RIGHT PANEL */}
      <RightPanel selectedElement={selectedElement} />

      {/* TEMPLATE PICKER MODAL */}
      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <TemplatePicker
          onSelect={(templateId) => {
            router.push(`/editor/new?template=${templateId}`);
            setIsModalOpen(false);
          }}
        />
      </Modal>
    </main>
  );
}