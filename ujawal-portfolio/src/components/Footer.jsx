import React from 'react';
import { Link } from 'react-router';
import { profile } from '../data/siteData';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link to="/" className="brand brand--footer"><span className="brand-mark">UP<span>.</span></span><span className="brand-name">UJAWAL PANDA</span></Link>
          <p className="footer-note">Curious by default. Building with intent.</p>
        </div>
        <div className="footer-right">
          <SocialLinks compact />
          <a className="footer-email" data-magnetic href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Ujawal Panda</span><span>Designed & built with curiosity <b>✳</b></span></div>
    </footer>
  );
}
