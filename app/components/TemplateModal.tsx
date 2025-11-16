"use client";

import { useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  onSelect: (templateId: string) => void;
}

export default function TemplateModal({ open, onClose, onSelect }: Props) {
  // Close modal when pressing ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl p-6">
        <h2 className="text-2xl font-bold mb-4">Choose a Template</h2>

        {/* Template grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* Template 1 */}
          <div
            onClick={() => onSelect("modern")}
            className="border rounded-lg p-4 cursor-pointer hover:border-blue-600 transition"
          >
            <div className="h-32 bg-gray-200 rounded mb-3"></div>
            <h3 className="font-semibold text-lg">Modern Template</h3>
            <p className="text-gray-500 text-sm mt-1">
              Clean and simple design
            </p>
          </div>

          {/* Template 2 */}
          <div
            onClick={() => onSelect("business")}
            className="border rounded-lg p-4 cursor-pointer hover:border-blue-600 transition"
          >
            <div className="h-32 bg-gray-200 rounded mb-3"></div>
            <h3 className="font-semibold text-lg">Business Template</h3>
            <p className="text-gray-500 text-sm mt-1">
              Professional look for companies
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-6 px-5 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          Close
        </button>
      </div>
    </div>
  );
}
