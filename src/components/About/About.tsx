import React from 'react';
import './About.css';

const STATS = [
  { num: '3.32', label: 'GPA at GSU' },
  { num: 'BS', label: 'Computer Science' },
  { num: '6+', label: 'Projects Shipped' },
  { num: 'ATL', label: 'Covington, GA' },
];

const About: React.FC = () => {
  return (
    <section id="about" className="section-wrapper section-wrapper--alt">
      <div className="section-label fade-in"><span>About</span></div>
      <div className="about__grid fade-in">
        <div>
          <h2 className="section-title">
            CS Foundation.<br />Full-Stack Focus.
          </h2>
          <div className="about__text">
            <p>
              I'm a recent Computer Science graduate from{' '}
              <strong>Georgia State University</strong> (GPA: 3.32) with hands-on experience
              building full-stack web applications and backend systems on real agile teams.
            </p>
            <p>
              My stack centers on <strong>React, TypeScript, Java, and SQL</strong>, backed by a
              CS foundation in algorithms, data structures, and computer architecture. I've
              shipped production software from spec to a live deployed URL, not just coursework.
            </p>
            <p>
              I'm actively seeking{' '}
              <strong>software developer and web development roles</strong> where I can keep
              growing fast and contribute from day one. Open to internships and co-ops.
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
