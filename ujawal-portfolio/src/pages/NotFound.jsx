import React from 'react';
import { Link } from 'react-router';

export default function NotFound() {
  return <div className="page-shell"><section className="not-found"><p className="eyebrow">404 / WRONG TURN</p><h1>This page isn’t part of the map.</h1><p>Let’s get you back to the portfolio.</p><Link to="/" className="button button--dark">Back home <span>↗</span></Link></section></div>;
}
