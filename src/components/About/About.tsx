import React from 'react';
import './About.css';

const STATS = [
  { num: '3.35', label: 'GPA at GSU' },
  { num: 'BS', label: 'Computer Science' },
  { num: '340', label: 'Emails hand-labeled for evals' },
  { num: 'ATL', label: 'Covington, GA' },
];

const About: React.FC = () => {
  return (
    <section id="about" className="section-wrapper section-wrapper--alt">
      <div className="section-label fade-in"><span>About</span></div>
      <div className="about__grid fade-in">
        <div>
          <h2 className="section-title">
            CS Foundation.<br />AI-First Engineering.
          </h2>
          <div className="about__text">
            <p>
              I'm a recent Computer Science graduate from{' '}
              <strong>Georgia State University</strong> (GPA: 3.35). Lately my work centers on
              building with large language models — and on proving whether they actually work.
            </p>
            <p>
              My lead project is an email-triage agent built on the <strong>Claude API</strong>,
              with a written spec, hand-labeled held-out evaluation sets and prompt-injection
              defenses. I also built <strong>Code Factory</strong>, a multi-agent pipeline in
              which planner, developer and reviewer agents take a feature from request to
              reviewed pull request.
            </p>
            <p>
              I'm looking for{' '}
              <strong>AI engineering and software engineering roles</strong> where LLMs are part
              of the product or the workflow. My background in full-stack development (React,
              TypeScript, Python, SQL) and CS fundamentals means I can ship the whole system,
              not just the prompt.
            </p>
          </div>
        </div>

        <div className="about__stats">
          {STATS.map(({ num, label }) => (
            <div key={label} className="about__stat-cell">
              <div className="about__stat-num">{num}</div>
              <div className="about__stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
