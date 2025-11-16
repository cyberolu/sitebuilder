"use client";

interface RightPanelProps {
  selectedElement: string | null;
}

export default function RightPanel({ selectedElement }: RightPanelProps) {
  return (
    <div className="w-72 bg-white border-l border-gray-300 h-full p-4">
      <h2 className="text-lg font-bold mb-4">Settings</h2>

      {!selectedElement && (
        <p className="text-gray-500">Select a section to edit</p>
      )}

      {selectedElement === "hero" && (
        <div>
          <label className="block text-sm font-semibold">Hero Title</label>
          <input
            className="w-full border p-2 rounded mt-1"
            placeholder="Edit the hero title..."
          />
        </div>
      )}

      {selectedElement === "textblock" && (
        <div>
          <label className="block text-sm font-semibold">Text Block</label>
          <textarea
            className="w-full border p-2 rounded mt-1"
            placeholder="Edit the text content..."
          />
        </div>
      )}
    </div>
  );
}
