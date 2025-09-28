// import React, { useState, useEffect } from "react";

const TypingEffect = () => {
  const word = "WORKOUT"; // Word to animate
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const typingInterval = setInterval(() => {
      setDisplayedText((prev) => prev + word[index]);
      setIndex((prevIndex) => prevIndex + 1);
    }, 200); // Speed of typing

    if (index === word.length) {
      clearInterval(typingInterval);

      // Restart after a short delay
      setTimeout(() => {
        setDisplayedText("");
        setIndex(0);
      }, 1000); // Delay before restarting
    }

    return () => clearInterval(typingInterval);
  }, [index, word]);

  return (
    <h1 className="text-4xl font-bold text-center mt-10 text-gray-800">
      {displayedText}
      <span className="animate-pulse">|</span> {/* Blinking cursor */}
    </h1>
  );
};

export default TypingEffect;
