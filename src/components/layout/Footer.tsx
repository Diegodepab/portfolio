import React from 'react';
import { socialLinks, siteConfig } from '../../data/config';
import { Icon } from '../icons/Icon';
import './Footer.css';

export const Footer: React.FC = () => (
  <footer className="site-footer">
    <div className="social-links-mobile">
      <a href={`mailto:${siteConfig.email}`} aria-label="Email">
        <Icon name="mail" size={20} ariaHidden />
      </a>
      {socialLinks.map((link) => (
        <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
          <Icon name={link.icon} size={20} ariaHidden />
        </a>
      ))}
    </div>
  </footer>
);
