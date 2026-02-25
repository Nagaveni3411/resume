import { Check } from "lucide-react";
import { RESUME_COLORS, RESUME_TEMPLATES } from "../../lib/resumeBuilder";

function TemplateColorPicker({ template, onTemplateChange, accentColor, onAccentColorChange }) {
  return (
    <section className="template-picker-wrap">
      <div className="template-thumb-grid">
        {RESUME_TEMPLATES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onTemplateChange(item)}
            className={`template-thumb ${template === item ? "active" : ""}`}
            aria-label={`Select ${item} template`}
          >
            <span className="template-thumb-title">{item}</span>
            <span className={`template-sketch template-sketch-${item.toLowerCase()}`} />
            {template === item ? (
              <span className="template-check">
                <Check size={12} />
              </span>
            ) : null}
          </button>
        ))}
      </div>

      <div className="color-picker-row">
        {RESUME_COLORS.map((color) => (
          <button
            key={color.value}
            type="button"
            onClick={() => onAccentColorChange(color.value)}
            className={`color-dot ${accentColor === color.value ? "active" : ""}`}
            title={color.name}
            aria-label={color.name}
            style={{ background: color.value }}
          />
        ))}
      </div>
    </section>
  );
}

export default TemplateColorPicker;
