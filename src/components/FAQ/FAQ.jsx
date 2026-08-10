import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "How do I book a food creator?",
    answer:
      "Browse creators, choose your preferred package, select a date, and confirm your booking.",
  },
  {
    question: "How long does content delivery take?",
    answer:
      "Most projects are delivered within 24–48 hours depending on the selected package.",
  },
  {
    question: "Can I choose my preferred creator?",
    answer:
      "Yes. You can view creator profiles, portfolios, ratings, and book the one you like.",
  },
  {
    question: "Do you travel to different cities?",
    answer:
      "Yes. Our creators are available across multiple cities, and travel can be arranged if needed.",
  },
  {
    question: "Can I cancel or reschedule my booking?",
    answer:
      "Yes. You can cancel or reschedule according to our cancellation policy before the shoot date.",
  },
];

function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="bg-black py-24 px-6">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-yellow-400">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-12">
          Everything you need to know before booking.
        </p>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="mb-5 rounded-2xl bg-zinc-900 border border-yellow-500/20 overflow-hidden"
          >
            <button
              onClick={() =>
                setOpen(open === index ? null : index)
              }
              className="w-full flex justify-between items-center px-6 py-5 text-left"
            >
              <span className="text-white font-semibold">
                {faq.question}
              </span>

              {open === index ? (
                <FaChevronUp className="text-yellow-400" />
              ) : (
                <FaChevronDown className="text-yellow-400" />
              )}
            </button>

            {open === index && (
              <div className="px-6 pb-5 text-gray-400">
                {faq.answer}
              </div>
            )}
          </div>
        ))}

      </div>
    </section>
  );
}

export default FAQ;