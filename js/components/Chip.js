/**
 * Chip / Pill badge component.
 */
import { escapeHtml } from './icons.js';

export function renderChip({ text, variant = 'skill', icon = '', className = '' }) {
  const classes = ['chip', `chip--${variant}`, className].filter(Boolean).join(' ');
  return `<span class="${classes}">${icon}<span>${escapeHtml(text)}</span></span>`;
}
