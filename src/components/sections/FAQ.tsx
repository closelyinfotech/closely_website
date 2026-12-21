"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
const questions = [
  [
    "What types of websites do you build?",
    "We build personal portfolios, modelling portfolios, business websites, product catalogues, e-commerce websites and custom web applications.",
  ],
  [
    "How much does a website cost?",
    "Every project is different. Pricing depends on your requirements, design preferences and functionality. Contact us for a personalised quotation.",
  ],
  [
    "How long does it take to build a website?",
    "The timeline depends on the complexity of your project. We will share an estimated delivery schedule after understanding your requirements.",
  ],
  [
    "Can I choose a design from your demo collection?",
    "Absolutely. You can select a design from our collection and discuss how we can customise it to suit your brand.",
  ],
  [
    "Will my website work on mobile devices?",
    "Yes. We design responsive websites that adapt to mobile phones, tablets and desktop screens.",
  ],
  [
    "Can you help with domains and hosting?",
    "Yes. We can help you choose and configure suitable domain and hosting options based on your requirements.",
  ],
  [
    "Can I request changes after delivery?",
    "Yes. You can contact us for updates, additional features and maintenance. The scope and any applicable charges will be discussed before proceeding.",
  ],
  [
    "How do I get started?",
    "Simply reach out through WhatsApp or email with your idea. We'll discuss your requirements and guide you through the next steps.",
  ],
];
export default function FAQ() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="faq" className="wrap ending" aria-labelledby="faq-heading">
      <div>
        <p className="eyebrow">Frequently asked questions</p>
        <h2 id="faq-heading">
          Questions?
          <br />
          We&apos;ve got <span>answers</span>
          <b>.</b>
        </h2>
        <p className="intro-text">
          Find out what to expect from your first conversation through launch
          and ongoing support.
        </p>
      </div>
      <div>
        {questions.map(([question, answer], i) => {
          const open = active === i;
          const Icon = open ? Minus : Plus;
          return (
            <div className="question" key={question}>
              <h3>
                <button
                  aria-expanded={open}
                  aria-controls={"answer-" + i}
                  onClick={() => setActive(open ? null : i)}
                >
                  {question}
                  <Icon aria-hidden size={21} />
                </button>
              </h3>
              <div id={"answer-" + i} aria-hidden={!open}>
                <div>
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
