import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";

function Questions() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  const questionAns = [
  {
    question: "What is Netflix?",
    answer:
      "Netflix is a streaming service that offers a wide variety of TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, anytime you want, without a single ad.",
  },
  {
    question: "Why is Netflix important?",
    answer:
      "Netflix provides on-demand entertainment, allowing users to watch content anytime and anywhere. It offers personalized recommendations, multiple device support, and a huge library of global content.",
  },
  {
    question: "Where can I watch Netflix?",
    answer:
      "You can watch Netflix on smart TVs, smartphones, tablets, laptops, gaming consoles, and streaming devices like Chromecast, Apple TV, and more.",
  },
  {
    question: "How do I cancel Netflix?",
    answer:
      "You can cancel your Netflix subscription anytime from your account settings. There are no cancellation fees, and you can continue to use the service until the end of your billing period.",
  },
  {
    question: "Is Netflix free?",
    answer:
      "Netflix is not free, but it offers different subscription plans at affordable prices. You can choose a plan based on your needs and enjoy unlimited streaming without ads.",
  },
];

  return (
    <div className="py-16 bg-black text-white">

      {/* ✅ Container */}
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Heading */}
        <div className="text-3xl font-bold mb-8">
          Frequently Asked Questions
        </div>

        {/* Questions */}
        <div className="space-y-4">
          {questionAns.map((item, index) => (
            <div key={index}>

              {/* Question */}
              <div
                onClick={() => handleToggle(index)}
                className="cursor-pointer text-lg bg-gray-800 p-5 flex justify-between items-center rounded"
              >
                <div>{item.question}</div>

                <div className="text-3xl">
                  {activeIndex === index ? "×" : "+"}
                </div>
              </div>

              {/* Answer */}
              <div
                className={`bg-gray-800 overflow-hidden transition-all duration-500 ${
                  activeIndex === index
                    ? "max-h-[200px] p-5 mt-1"
                    : "max-h-0"
                }`}
              >
                <p className="text-gray-300">{item.answer}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Questions;