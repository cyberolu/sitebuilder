"use client";

import { useState } from "react";
import TemplateModal from "../components/TemplateModal";

export default function DashboardPage() {
  const [open, setOpen] = useState(false);

  const handleSelectTemplate = (templateId: string) => {
    setOpen(false);
    
    // Redirect to editor with template ID
    window.location.href = `/editor/new?template=${templateId}`;
  };

  return (
    <main className="min-h-screen px-10 py-10 bg-gray-50">

      {/* Modal */}
      <TemplateModal 
        open={open}
        onClose={() => setOpen(false)} 
        onSelect={handleSelectTemplate}
      />

      <h1 className="text-3xl font-bold mb-6">Your Sites</h1>

      <div className="mb-6">
        <button
          onClick={() => setOpen(true)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + Create New Site
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-5 bg-white shadow rounded-lg">
          <h2 className="text-xl font-semibold">My First Website</h2>
          <p className="text-gray-500 mt-2">Created 1 day ago</p>
        </div>
      </div>
    </main>
  );
}
