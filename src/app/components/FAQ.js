"use client";
import { useState } from "react";

const faqs = [
  {
    question: "How does your dog poop removal service work?",
    answer: "It's simple! Just call or text us at 719-297-1125 or email matthew.kobilan@gmail.com to schedule. We'll come to your Pueblo home on your scheduled day, thoroughly clean your yard of all dog waste, and haul it away. You don't even need to be home!"
  },
  {
    question: "How much does dog poop scooping cost in Pueblo?",
    answer: "Our pricing is simple and affordable. Weekly visits are just $10 per visit ($40/month), bi-weekly visits are $20 per visit ($80/month), and three-times-weekly visits are $25 per visit ($100/month). One-time cleanups are $40, and initial cleanings range from $25-$100 depending on yard condition."
  },
  {
    question: "Do I need to be home when you come?",
    answer: "No! As long as we have access to your yard (unlocked gate or gate code), we'll take care of everything while you're away. We'll send you a notification when the service is complete."
  },
  {
    question: "What areas in Pueblo do you serve?",
    answer: "We serve the entire City of Pueblo, Colorado including Pueblo West, Belmont, Aberdeen, Mesa Junction, Bessemer, and all surrounding Pueblo neighborhoods."
  },
  {
    question: "How do you dispose of the dog waste?",
    answer: "We bag all waste securely and dispose of it in an eco-friendly manner. We never leave waste in your trash cans — we haul everything away with us."
  },
  {
    question: "Is your service safe for my pets and family?",
    answer: "Absolutely! We use no chemicals or harmful products. Our service simply involves the physical removal of pet waste from your yard, making it safer and healthier for your family and pets."
  },
  {
    question: "Can I schedule a one-time yard cleanup?",
    answer: "Yes! Our one-time cleanup service is $40 and is perfect for spring cleaning, moving in/out, or getting your yard back in shape. For yards with heavy accumulation, our initial cleaning service ranges from $25-$100."
  },
  {
    question: "What if I have multiple dogs?",
    answer: "No problem! Our pricing stays the same regardless of how many dogs you have. Whether you have one pup or a whole pack, the price per visit remains the same."
  },
  {
    question: "Do you offer service during winter months?",
    answer: "Yes, we provide year-round dog poop removal service in Pueblo. Snow or shine, we'll keep your yard clean. In cases of severe weather, we'll communicate any schedule adjustments."
  },
  {
    question: "How do I get started with Southern Colorado Poop Scoop?",
    answer: "Getting started is easy! Simply call or text us at 719-297-1125 or email matthew.kobilan@gmail.com. We'll set up your service schedule and have your Pueblo yard looking great in no time."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section faq" id="faq">
      <div className="container">
        <h2 className="text-center">Frequently Asked Questions</h2>
        <p className="section-subheading">
          Everything you need to know about our Pueblo dog poop removal service
        </p>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? "active" : ""}`}
            >
              <div 
                className="faq-question" 
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
                <span className="faq-indicator">+</span>
              </div>
              <div className="faq-answer">
                <p style={{ paddingTop: "1rem", margin: 0 }}>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
