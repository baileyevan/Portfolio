import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero__grid-bg" />
      <div className="hero__glow" />

      <div className="hero__content fade-in">
        <div className="hero__tag">Open to opportunities</div>
        <h1 className="hero__name">
          Bailey<br />
          <span className="hero__name-accent">Reese</span>
        </h1>
        <p className="hero__title">Software Engineer · AI Systems</p>
        <p className="hero__desc">
          CS graduate from Georgia State University. I build software with LLMs at the core —
          agents that are specified in writing, measured with real evaluations, and hardened
          against untrusted input — plus the full-stack apps around them.
        </p>
        <div className="hero__cta">
          <a href="#projects" className="btn btn--primary">View Projects</a>
          <a href="#contact" className="btn btn--outline">Get in Touch</a>
        </div>
      </div>

      <div className="hero__terminal fade-in">
        <div className="hero__terminal-bar">
          <span className="hero__dot hero__dot--r" />
          <span className="hero__dot hero__dot--y" />
          <span className="hero__dot hero__dot--g" />
          <span className="hero__terminal-title">profile.py</span>
        </div>
        <div className="hero__terminal-body">
          <pre>
            <span className="t-comment"># Bailey Reese — Software Engineer, AI Systems{'\n'}</span>
            {'\n'}
            <span className="t-prompt">$ </span>
            <span className="t-cmd">python profile.py{'\n'}</span>
            {'\n'}
            <span className="t-key">name</span>{'      = '}
            <span className="t-val">"Bailey Reese"{'\n'}</span>
            <span className="t-key">location</span>{'  = '}
            <span className="t-val">"Covington, GA"{'\n'}</span>
            <span className="t-key">degree</span>{'    = '}
            <span className="t-val">"BS Computer Science"{'\n'}</span>
            <span className="t-key">school</span>{'    = '}
            <span className="t-val">"Georgia State University"{'\n'}</span>
            <span className="t-key">gpa</span>{'       = '}
            <span className="t-val">{'3.32\n'}</span>
            {'\n'}
            <span className="t-key">stack</span>{' = [\n'}
            {'  '}
            <span className="t-val">"Python"</span>{', '}
            <span className="t-val">"TypeScript"</span>{', '}
            <span className="t-val">{'\"React\",\n'}</span>
            {'  '}
            <span className="t-val">"FastAPI"</span>{', '}
            <span className="t-val">"Claude API"</span>{', '}
            <span className="t-val">{'\"SQL\",\n'}</span>
            {']\n'}
            {'\n'}
            <span className="t-key">focus</span>{' = '}
            <span className="t-val">"LLM agents + evals"{'\n'}</span>
            {'\n'}
            <span className="t-key">status</span>{' = '}
            <span className="t-val">"open_to_work" </span>
            <span className="t-comment">{'# True\n'}</span>
            {'\n'}
            <span className="t-prompt">&gt; </span>
            <span className="t-cmd">_</span>
            <span className="t-cursor" />
          </pre>
        </div>
      </div>
    </section>
  );
};

export default Hero;
