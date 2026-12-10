/**
 * Ember: the YT Plan theme, built from the team's four colours.
 *   #0C0C0C black   page background
 *   #481E14 brown   raised fills, neutral badges, strong borders
 *   #9B3922 rust    control borders
 *   #F2613F orange  accent: the current item, buttons, links
 * The palette has no light tone, so text is a warm off-white.
 * Everything else (fonts, radius, motion, status colours for badges) comes from Gothic.
 * Dark only, so each tuple holds the same value twice.
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {gothicTheme} from '@astryxdesign/theme-gothic';

const black = '#0C0C0C';
const brown = '#481E14';
const rust = '#9B3922';
const orange = '#F2613F';

// Steps the four colours can't cover on their own.
const card = '#151110'; // black with a trace of brown, for cards
const popover = '#24130E'; // menus, between card and brown
const text = '#F4E9E1'; // warm off-white
const textSoft = '#BFA99E'; // secondary text
const textFaint = '#6F5A51'; // disabled text

const both = (v: string): [string, string] => [v, v];

// Gothic sets its own text colours again on every part that paints a fill of
// its own (cards, panels, inputs, menus, dialogs). Point those at Ember's.
const SURFACE_TEXT = {
  '--color-text-primary': text,
  '--color-text-secondary': textSoft,
  '--color-text-accent': orange,
};
const STRIPED_ROW = ':nth-child(even of :not([data-expansion-panel]))';
const OWN_FILL_RULES: ReadonlyArray<readonly [string, string, string?]> = [
  ['card', 'variant:default'],
  ['card', 'variant:muted'],
  ['clickable-card', 'variant:default'],
  ['clickable-card', 'variant:muted'],
  ['selectable-card', 'variant:default'],
  ['selectable-card', 'variant:muted'],
  ['section', 'variant:section'],
  ['section', 'variant:muted'],
  ['app-shell', 'variant:surface'],
  ['app-shell', 'variant:section'],
  ['app-shell-header', 'variant:surface'],
  ['app-shell-sidenav', 'variant:surface'],
  ['layout-panel', 'base'],
  ['layout-content', 'base'],
  ['code', 'base'],
  ['avatar', 'base'],
  ['avatar-group-overflow', 'base'],
  ['segmented-control-item', 'selected'],
  ['step-indicator', 'progress:not-started'],
  ['table-row', 'striped', STRIPED_ROW],
  ['banner-content', 'base'],
  ['input-group-text', 'base'],
  ['text-input', 'base'],
  ['text-area', 'base'],
  ['number-input', 'base'],
  ['date-input', 'base'],
  ['date-range-input', 'base'],
  ['date-time-input-date-segment', 'base'],
  ['date-time-input-time-segment', 'base'],
  ['time-input', 'base'],
  ['file-input', 'base'],
  ['typeahead', 'base'],
  ['tokenizer', 'base'],
  ['selector', 'variant:input'],
  ['multi-selector', 'variant:input'],
  ['selector-popup', 'base'],
  ['multi-selector-popup', 'base'],
  ['dropdown-menu', 'base'],
  ['dropdown-menu-radio', 'base'],
  ['context-menu', 'base'],
  ['popover', 'base'],
  ['hover-card', 'base'],
  ['dialog', 'base'],
  ['drawer', 'base'],
  ['bottom-sheet', 'base'],
  ['chat-composer-drawer', 'base'],
];
const ownFillText: Record<string, Record<string, object>> = {};
for (const [part, key, selector] of OWN_FILL_RULES) {
  ownFillText[part] = {
    ...ownFillText[part],
    [key]: selector ? {[selector]: {...SURFACE_TEXT, color: 'var(--color-text-primary)'}} : SURFACE_TEXT,
  };
}

export const emberTheme = defineTheme({
  name: 'ember',
  extends: gothicTheme,
  components: ownFillText,
  tokens: {
    '--color-background-body': both(black),
    '--color-background-surface': both(black),
    '--color-background-card': both(card),
    '--color-background-muted': both(brown),
    '--color-background-popover': both(popover),
    '--color-background-inverted': both(text),
    '--color-background-gray': both(brown),
    '--color-syntax-background': both(black),

    '--color-border': both(`${text}1a`),
    '--color-border-emphasized': both(brown),
    '--color-border-control': both(rust),
    '--color-border-gray': both(rust),

    '--color-text-primary': both(text),
    '--color-text-secondary': both(textSoft),
    '--color-text-disabled': both(textFaint),
    '--color-text-gray': both(text),
    '--color-icon-primary': both(text),
    '--color-icon-secondary': both(textSoft),
    '--color-icon-disabled': both(textFaint),
    '--color-icon-gray': both(text),
    '--color-on-dark': both(text),
    '--color-on-light': both(black),

    '--color-accent': both(orange),
    '--color-accent-muted': both(`${orange}2e`),
    '--color-on-accent': both(black),
    '--color-text-accent': both(orange),
    '--color-icon-accent': both(orange),

    '--color-neutral': both(`${text}1a`),
    '--color-overlay': both(`${black}cc`),
    '--color-overlay-hover': both(`${text}0d`),
    '--color-overlay-pressed': both(`${text}1a`),
    '--color-skeleton': both(brown),
    '--color-on-success': both(black),
    '--color-on-warning': both(black),
    '--color-on-error': both(black),
    '--color-on-info': both(black),
  },
});

export const colorModes = ['dark'];
