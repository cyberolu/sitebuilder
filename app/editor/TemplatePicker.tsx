"use client";

interface TemplatePickerProps {
  onSelect: (templateId: string) => void;
}

export default function TemplatePicker({ onSelect }: TemplatePickerProps) {
  const templates = [
    { id: "blank", name: "Blank Template" },
    { id: "business", name: "Business Landing" },
    { id: "portfolio", name: "Portfolio" },
    { id: "blog", name: "Blog Layout" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Choose a template</h2>

      <div className="grid grid-cols-2 gap-4">
        {templates.map((t) => (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            className="border p-4 rounded-xl hover:border-blue-500 transition"
          >
            <div className="font-semibold">{t.name}</div>
            <div className="text-gray-500 text-sm">Click to select</div>
          </button>
        ))}
      </div>
    </div>
  );
}
