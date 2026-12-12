import React from 'react';
import { socialLinks } from '../data/siteData';
import Icon from './Icons';

const iconFor = { GitHub: 'github', LinkedIn: 'linkedin', Instagram: 'instagram' };

export default function SocialLinks({ compact = false }) {
  return (
    <div className={`social-links ${compact ? 'social-links--compact' : ''}`}>
      {socialLinks.map((item) => (
        <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={`Open ${item.label}`} title={item.label}>
          <Icon name={iconFor[item.label]} size={compact ? 17 : 19} />
          {!compact && <span>{item.label}</span>}
        </a>
      ))}
    </div>
  );
}
