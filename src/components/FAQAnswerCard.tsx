import React from "react";

export interface FAQAnswerCardProps {
  question: string;
  answer: string;
  onClose: () => void;
}

const FAQAnswerCard: React.FC<FAQAnswerCardProps> = ({
  question,
  answer,
  onClose,
}) => (
  <div className="faq-answer-card">
    <div className="faq-card-header">
      <span className="faq-q">{question}</span>
      <button
        className="faq-icon-btn"
        onClick={onClose}
        aria-label="Collapse"
        tabIndex={0}
      >
        <span className="faq-icon">−</span>
      </button>
    </div>
    <div className="faq-card-answer">{answer}</div>
  </div>
);

export default FAQAnswerCard;
