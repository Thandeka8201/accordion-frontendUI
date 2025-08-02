import React, { useState } from "react";
import FAQItem from "./FAQItem";
import FAQAnswerCard from "./FAQAnswerCard";

export interface FAQ {
  question: string;
  answer: string;
}

interface FAQListProps {
  faqs: FAQ[];
  layout: "desktop" | "mobile";
}

const FAQList: React.FC<FAQListProps> = ({ faqs, layout }) => {
    
  // Track expanded indices as a Set for easy toggle
  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(new Set());

  const handleToggle = (idx: number) => {
    setExpandedIndices(prev => {
      const newSet = new Set(prev);
      if (newSet.has(idx)) {
        newSet.delete(idx);
      } else {
        newSet.add(idx);
      }
      return newSet;
    });
  };

  return (
    <div className={`faq-list ${layout}`}>
      {faqs.map((faq, idx) => (
        <React.Fragment key={idx}>
          <FAQItem
            question={faq.question}
            expanded={expandedIndices.has(idx)}
            onToggle={() => handleToggle(idx)}
          />
          {expandedIndices.has(idx) && (
            <FAQAnswerCard
              question={faq.question}
              answer={faq.answer}
              onClose={() => handleToggle(idx)}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default FAQList;