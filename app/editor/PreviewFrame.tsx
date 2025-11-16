"use client";

import React from "react";

interface PreviewFrameProps {
  selectedElement: string | null;
  onSelect: (id: string) => void;
  template: string | null;
}

// TEMP template system
// Later we will move templates into /app/templates/*
const TEMPLATES: Record<string, string> = {
  template1: `
    <div style="padding: 40px;">
      <h1 style="color: #333;">Template 1 Loaded</h1>
      <p>This is a demo template.</p>
    </div>
  `,

  template2: `
    <section style="padding: 50px; background: #f4f4f4;">
      <h2>Template 2</h2>
      <p>Another sample template.</p>
    </section>
  `,
};

export default function PreviewFrame({
  selectedElement,
  onSelect,
  template,
}: PreviewFrameProps) {

  // Load template HTML OR fallback if none found
  const html = template && TEMPLATES[template]
    ? TEMPLATES[template]
    : `<div style="padding:40px;"><h2>No template selected</h2></div>`;

  return (
    <iframe
      className="w-full h-full bg-white"
      srcDoc={html}
      sandbox="allow-same-origin allow-scripts"
    />
  );
}
