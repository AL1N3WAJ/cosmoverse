import { ALL_CELESTIAL_NAMES } from '@data/solarSystem';
import type { SceneManager } from '@engine/SceneManager';
import type { Planet } from '@entities/Planet';
import type { Sun } from '@entities/Sun';

type FocusCallback = (id: string) => void;

/**
 * Glassmorphism search bar with keyboard-navigable autocomplete.
 * Keyboard shortcut: '/' or Ctrl+K to focus.
 */
export class SearchBar {
  private el:       HTMLElement;
  private input:    HTMLInputElement;
  private dropdown: HTMLElement;

  private _focusCallbacks: FocusCallback[] = [];
  private _selectedIndex = -1;
  private _filtered:      typeof ALL_CELESTIAL_NAMES = [];

  constructor(container: HTMLElement) {
    this.el = document.createElement('div');
    this.el.className = 'search-bar-wrapper';
    this.el.innerHTML = `
      <div class="search-bar glass-card" id="search-bar">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" width="16" height="16">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          id="search-input"
          class="search-input"
          type="text"
          placeholder="Search: Earth, Jupiter, Boötes Void…"
          autocomplete="off"
          spellcheck="false"
          aria-label="Search celestial objects"
          aria-autocomplete="list"
          aria-controls="search-dropdown"
        />
        <kbd class="search-kbd">/ or Ctrl+K</kbd>
      </div>
      <div class="search-dropdown glass-card hidden" id="search-dropdown" role="listbox">
      </div>
    `;
    container.appendChild(this.el);

    this.input    = this.el.querySelector('#search-input')!;
    this.dropdown = this.el.querySelector('#search-dropdown')!;

    this._bindEvents();
  }

  onFocus(cb: FocusCallback): void {
    this._focusCallbacks.push(cb);
  }

  private _bindEvents(): void {
    this.input.addEventListener('input', () => this._onInput());
    this.input.addEventListener('keydown', e => this._onKeyDown(e));
    this.input.addEventListener('blur',   () => setTimeout(() => this._hideDropdown(), 200));

    // Global shortcut: '/' or Ctrl+K
    window.addEventListener('keydown', e => {
      if ((e.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes((e.target as Element).tagName)) ||
          (e.ctrlKey && e.key === 'k')) {
        e.preventDefault();
        this.input.focus();
        this.input.select();
      }
    });
  }

  private _onInput(): void {
    const query = this.input.value.trim().toLowerCase();
    if (!query) { this._hideDropdown(); return; }

    this._filtered = ALL_CELESTIAL_NAMES.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.aliases.some(a => a.includes(query)),
    ).slice(0, 8);

    this._renderDropdown();
  }

  private _renderDropdown(): void {
    if (this._filtered.length === 0) {
      this._hideDropdown();
      return;
    }

    this._selectedIndex = -1;
    this.dropdown.innerHTML = this._filtered.map((item, i) => `
      <div class="search-result" role="option" data-id="${item.id}" data-index="${i}">
        <span class="result-icon">${celestialIcon(item.id)}</span>
        <span class="result-name">${item.name}</span>
      </div>
    `).join('');

    this.dropdown.classList.remove('hidden');

    this.dropdown.querySelectorAll('.search-result').forEach(el => {
      el.addEventListener('mousedown', () => {
        const id = (el as HTMLElement).dataset['id']!;
        this._select(id);
      });
    });
  }

  private _onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this._selectedIndex = Math.min(this._selectedIndex + 1, this._filtered.length - 1);
      this._highlightItem();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this._selectedIndex = Math.max(this._selectedIndex - 1, 0);
      this._highlightItem();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (this._selectedIndex >= 0 && this._filtered[this._selectedIndex]) {
        this._select(this._filtered[this._selectedIndex].id);
      } else if (this._filtered.length > 0) {
        this._select(this._filtered[0].id);
      }
    } else if (e.key === 'Escape') {
      this._hideDropdown();
      this.input.blur();
    }
  }

  private _highlightItem(): void {
    const items = this.dropdown.querySelectorAll('.search-result');
    items.forEach((el, i) => el.classList.toggle('active', i === this._selectedIndex));
  }

  private _select(id: string): void {
    const item = ALL_CELESTIAL_NAMES.find(n => n.id === id);
    if (item) this.input.value = item.name;
    this._hideDropdown();
    this.input.blur();
    for (const cb of this._focusCallbacks) cb(id);
  }

  private _hideDropdown(): void {
    this.dropdown.classList.add('hidden');
    this._filtered = [];
  }
}

function celestialIcon(id: string): string {
  const icons: Record<string, string> = {
    sun:          '☀️',
    mercury:      '⚫',
    venus:        '🌕',
    earth:        '🌍',
    mars:         '🔴',
    jupiter:      '🟠',
    saturn:       '🪐',
    uranus:       '🔵',
    neptune:      '🌊',
    bootes_void:  '🕳️',
    sloan_wall:   '🧱',
    quasar_dawn:  '🌟',
  };
  return icons[id] ?? '✦';
}
