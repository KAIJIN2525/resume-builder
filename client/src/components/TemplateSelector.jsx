import { CheckIcon, LayoutIcon, ChevronDownIcon } from "lucide-react";
import React, { useState } from "react";

const TemplateSelector = ({ selectedTemplate, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const templates = [
    {
      id: "classic",
      name: "Classic",
      preview:
        "A clean, traditional resume format with clear sections and professional typography",
      category: "Professional",
    },
    {
      id: "modern",
      name: "Modern",
      preview:
        "Sleek design with strategic use of color and modern font choices",
      category: "Professional",
    },
    {
      id: "minimal",
      name: "Minimal",
      preview: "Ultra-clean design that puts your content front and center",
      category: "Professional",
    },
    {
      id: "minimal-image",
      name: "Minimal Image",
      preview: "Minimal design with a profile image and clean typography",
      category: "Professional",
    },
    {
      id: "compact",
      name: "Compact",
      preview: "Space-optimized one-page design with multi-column layout",
      category: "Professional",
    },
    {
      id: "executive",
      name: "Executive",
      preview:
        "Leadership-focused layout with achievements and core competencies highlighted",
      category: "Executive",
    },
    {
      id: "creative",
      name: "Creative",
      preview:
        "Portfolio-style design perfect for designers and creative professionals",
      category: "Creative",
    },
    {
      id: "technical",
      name: "Technical",
      preview:
        "Developer-friendly format with tech stack categorization and code-inspired design",
      category: "Technical",
    },
    {
      id: "academic",
      name: "Academic",
      preview:
        "Research-focused layout with publications and education emphasis",
      category: "Academic",
    },
  ];

  // Group templates by category
  const templatesByCategory = templates.reduce((acc, template) => {
    if (!acc[template.category]) {
      acc[template.category] = [];
    }
    acc[template.category].push(template);
    return acc;
  }, {});

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm text-blue-600 bg-gradient-to-br from-blue-50 to-blue-100 ring-blue-300 hover:ring transition-all px-3 py-2 rounded-lg"
      >
        <LayoutIcon size={16} />
        <span className="max-sm:hidden">Template</span>
        {/* <ChevronDownIcon
          size={14}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        /> */}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-80 mt-2 z-20 bg-white rounded-lg border border-gray-200 shadow-lg">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-800">Choose a Template</h3>
            <p className="text-sm text-gray-500 mt-1">
              Select your preferred resume style
            </p>
          </div>

          {/* Scrollable Content */}
          <div className="max-h-96 overflow-y-auto">
            {Object.entries(templatesByCategory).map(
              ([category, categoryTemplates]) => (
                <div
                  key={category}
                  className="border-b border-gray-100 last:border-b-0"
                >
                  {/* Category Header */}
                  <div className="px-4 py-2 bg-gray-50">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      {category}
                    </h4>
                  </div>

                  {/* Templates in this category */}
                  <div className="p-2">
                    {categoryTemplates.map((template) => (
                      <div
                        key={template.id}
                        onClick={() => {
                          onChange(template.id);
                          setIsOpen(false);
                        }}
                        className={`relative p-3 mb-1 rounded-lg cursor-pointer transition-all ${
                          selectedTemplate === template.id
                            ? "bg-blue-50 border border-blue-200"
                            : "hover:bg-gray-50 border border-transparent"
                        }`}
                      >
                        {selectedTemplate === template.id && (
                          <div className="absolute top-3 right-3">
                            <div className="size-5 bg-blue-500 rounded-full flex items-center justify-center">
                              <CheckIcon className="size-3 text-white" />
                            </div>
                          </div>
                        )}

                        <div className="pr-8">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium text-gray-800 text-sm">
                              {template.name}
                            </h4>
                          </div>
                          <p className="text-xs text-gray-500 leading-relaxed">
                            {template.preview}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-gray-200 bg-gray-50 rounded-b-lg">
            <p className="text-xs text-gray-500 text-center">
              {templates.length} templates available
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateSelector;
