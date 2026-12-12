import React, { useState } from 'react';
import { NavLink, Link } from 'react-router';
import Icon from './Icons';
import SocialLinks from './SocialLinks';

const navItems = [
  ['About', '/about'],
  ['Projects', '/projects'],
  ['Journey', '/experience'],
  ['Contact', '/contact'],
];

export default function Header({ theme = 'light', onToggleTheme = () => {} }) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="Ujawal Panda home">
          <span className="brand-mark">UP<span>.</span></span>
          <span className="brand-name">UJAWAL PANDA</span>
        </Link>
        <button className="menu-toggle" type="button" onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>
          <Icon name={open ? 'close' : 'menu'} size={21} />
        </button>
        <nav className={`main-nav ${open ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={closeMenu} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>
          ))}
          <div className="nav-social"><SocialLinks compact /></div>
          <button className="theme-toggle" type="button" onClick={() => { onToggleTheme(); closeMenu(); }} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'dark'} data-magnetic>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15} />
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <a className="nav-cta" href="/resume/Ujawal_Panda_Resume.docx" download data-magnetic>Resume <Icon name="download" size={14} /></a>
        </nav>
      </div>
    </header>
  );
}
