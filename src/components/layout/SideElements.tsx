import React from 'react';
import { socialLinks, siteConfig } from '../../data/config';
import { Icon } from '../icons/Icon';
import type { Palette } from '../../utils/palettes';
import './SideElements.css';

interface SideElementsProps {
  pokemon: Palette;
  onPokemonChange: () => void;
}

interface PokemonButtonProps extends SideElementsProps {
  compact?: boolean;
}

export const PokemonButton: React.FC<PokemonButtonProps> = ({ pokemon, onPokemonChange, compact = false }) => (
  <div className={`pokemon-trigger-wrap${compact ? ' pokemon-trigger-wrap--compact' : ''}`}>
    <button
      type="button"
      className="pokemon-trigger"
      onClick={onPokemonChange}
      aria-label={`Cambiar paleta Pokémon. Pokémon actual: ${pokemon.name}`}
      aria-describedby="pokemon-palette-status"
    >
      <img
        key={pokemon.sprite}
        src={pokemon.sprite}
        alt=""
        width={compact ? 44 : 40}
        height={compact ? 44 : 40}
        decoding="async"
        className="pokemon-trigger__image"
      />
    </button>
    <span className="pokemon-tooltip" aria-hidden="true">{pokemon.name}</span>
  </div>
);

export const SideElements: React.FC<SideElementsProps> = ({ pokemon, onPokemonChange }) => (
  <>
    {/* Left side: Social & Contact Links */}
    <div className="side-elements side-elements-left">
      <ul className="side-list">
        <li className="side-line side-line-leading" />
        <li>
          <a href={`mailto:${siteConfig.email}`} className="side-social-link" aria-label="Email">
            <Icon name="mail" size={20} />
          </a>
        </li>
        {socialLinks.map((link) => (
          <li key={link.name}>
            <a href={link.url} target="_blank" rel="noopener noreferrer" className="side-social-link" aria-label={link.name}>
              <Icon name={link.icon} size={20} />
            </a>
          </li>
        ))}
        <li className="side-line side-line-divider" />
        <li className="side-pokemon">
          <PokemonButton pokemon={pokemon} onPokemonChange={onPokemonChange} />
        </li>
      </ul>
    </div>

    <span id="pokemon-palette-status" className="visually-hidden" aria-live="polite">
      Paleta de {pokemon.name} activada
    </span>
  </>
);
