import React from 'react';

export default function SectionHeading({ eyebrow, title, link, to }) {
  return (
    <div className="section-heading">
      <div><p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p><h2>{title}</h2></div>
      {link && <a className="text-link" href={to}>{link}<span aria-hidden="true"> ↗</span></a>}
    </div>
  );
}
