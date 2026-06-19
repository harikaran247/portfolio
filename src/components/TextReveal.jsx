import React from 'react';
import { motion } from 'framer-motion';
import { wordByWord } from '../utils/animations';

const TextReveal = ({ text, as: Component = "p", className = "" }) => {
  const words = text.split(" ");

  return (
    <motion.div
      variants={wordByWord.container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={className}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={wordByWord.child} className="inline-block mr-2">
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default TextReveal;
