"use client";

interface LeftSidebarProps {
  onSelect: (value: string) => void;
}

export default function LeftSidebar({ onSelect }: LeftSidebarProps) {
  return (
    <div className="w-64 bg-gray-900 text-white h-full p-4 flex flex-col">
      <h2 className="text-lg font-bold mb-4">Sections</h2>

      <button
        onClick={() => onSelect("hero")}
        className="mb-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded"
      >
        Hero Section
      </button>

      <button
        onClick={() => onSelect("textblock")}
        className="mb-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded"
      >
        Text Block
      </button>

      <button
        onClick={() => onSelect("gallery")}
        className="mb-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded"
      >
        Image Gallery
      </button>

      <div className="mt-auto text-gray-400 text-xs">
        Website Builder v1
      </div>
    </div>
  );
}
