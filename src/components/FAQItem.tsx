import React from "react";

export interface FAQItemProps {
  question: string;
  expanded: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({
  question,
  expanded,
  onToggle,
}) => (
  <div className="faq-item-row">
    <button
      className="faq-question-btn"
      onClick={onToggle}
      aria-expanded={expanded}
      aria-controls={`faq-answer-${question}`}
      tabIndex={0}
    >
      <span className="faq-q">{question}</span>
      <span className="faq-icon" aria-label={expanded ? "Collapse" : "Expand"}>
        +
      </span>
    </button>
  </div>
);

export default FAQItem;