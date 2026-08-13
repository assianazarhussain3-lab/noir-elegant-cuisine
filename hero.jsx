import { motion } from "framer-motion";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero container" id="top">
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        available for new projects — fall 2026
      </motion.p>

      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Hi, I'm Riley —<br />
        I build things that
        <span className="hero-title-highlight"> feel alive</span>
        <img
          className="hero-squiggle"
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 20'%3E%3Cpath d='M2 15 Q 30 2, 55 12 T 110 10 T 165 12 T 198 8' stroke='%23FF5D73' stroke-width='5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"
          alt=""
          aria-hidden="true"
        />
      </motion.h1>

      <motion.p
        className="hero-sub"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Full-stack developer who likes JavaScript, tiny animations, and turning
        boring problems into playful interfaces. Currently building web apps
        with React, Node, and way too much curiosity.
      </motion.p>

      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <a className="btn btn-primary" href="#work">
          See my work
        </a>
        <a className="btn btn-ghost" href="#contact">
          Let's talk →
        </a>
      </motion.div>

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="stat">
          <strong>12+</strong>
          <span>projects shipped</span>
        </div>
        <div className="stat">
          <strong>3</strong>
          <span>years coding for fun & profit</span>
        </div>
        <div className="stat">
          <strong>∞</strong>
          <span>cups of coffee</span>
        </div>
      </motion.div>
    </section>
  );
}