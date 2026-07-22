"use client";

import { useState } from "react";

export default function FAQ() {
  const questions = [
    {
      question: "What is Accredian?",
      answer:
        "Accredian provides career-focused learning programs designed to help learners develop industry skills.",
    },
    {
      question: "How does the referral program work?",
      answer:
        "Share your referral link with friends. When they join successfully, you earn rewards.",
    },
    {
      question: "Who can join these programs?",
      answer:
        "Students, working professionals, and anyone looking to improve their skills can join.",
    },
    {
      question: "How can I get support?",
      answer:
        "You can contact our support team through the contact section.",
    },
  ];

  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-gray-600">
            Find answers to common questions.
          </p>
        </div>


        <div className="mt-10 space-y-5">

          {questions.map((item, index) => (
            <div
              key={index}
              className="border rounded-xl p-5 shadow-sm"
            >

              <button
                className="w-full flex justify-between items-center font-semibold text-left"
                onClick={() =>
                  setOpen(open === index ? null : index)
                }
              >
                {item.question}

                <span className="text-blue-600 text-xl">
                  {open === index ? "−" : "+"}
                </span>

              </button>


              {open === index && (
                <p className="mt-4 text-gray-600">
                  {item.answer}
                </p>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}