import React from 'react';

export default function PageIntro({ eyebrow, title, description }) {
  return (
    <section className="page-intro">
      <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="page-intro-copy">{description}</p>}
    </section>
  );
}
