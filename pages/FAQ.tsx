import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const FAQItem = ({
  question,
  answer
}: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full py-6 flex items-center justify-between text-left hover:text-indigo-600 transition-colors">
        <span className="text-lg font-semibold text-slate-900">
          {question}
        </span>
        {isOpen ? (
          <ChevronUp size={20} />
        ) : (
          <ChevronDown size={20} />
        )}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 pb-6" : "max-h-0"}`}>
        <p className="text-slate-600 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ = () => {
  const faqs = [{
    question: "What are the dimensions of the desk mats?",
    answer: "Our standard premium mats are 900x400mm (approximately 35.4 x 15.7 inches) with a thickness of 4mm. We also offer compact and extended sizes on select designs."
  }, {
    question: "Is the pricing really $20?",
    answer: "Yes! At PLANORUM, we believe in accessible premium quality. Our curated collection items are priced at a flat $20."
  }, {
    question: "How long does shipping take?",
    answer: "Standard orders ship within 2-3 business days. Global delivery typically takes 7-12 business days."
  }, {
    question: "What materials are used?",
    answer: "We use high-density micro-woven cloth for the surface and a non-slip natural open-cell rubber base. All mats feature anti-fray stitched edges and a water-resistant coating."
  }];
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
      <div className="text-center space-y-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">Frequently Asked Questions</h1>
        <p className="text-slate-500 text-lg">Everything you need to know about Planorum desk mats.</p>
      </div>
      <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-slate-100">
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
};

export default FAQ;
