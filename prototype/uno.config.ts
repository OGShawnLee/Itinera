import { defineConfig, presetWind3 } from 'unocss'

const rgb = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`

// Semantic tokens: borderless tonal minimalism (light default & clean dark).
const palette = {
  canvas: rgb('canvas'),
  stage: rgb('stage'),
  surface: { DEFAULT: rgb('surface'), alt: rgb('surface-alt') },
  elevated: rgb('elevated'),
  ink: { DEFAULT: rgb('ink'), muted: rgb('ink-muted') },
  line: { DEFAULT: rgb('line'), strong: rgb('line-strong') },
  brand: {
    DEFAULT: rgb('brand'),
    ink: rgb('brand-ink'),
    soft: rgb('brand-soft'),
    tint: rgb('brand-tint'),
  },
  ok: {
    surface: rgb('ok-surface'),
    text: rgb('ok-text'),
    border: rgb('ok-border'),
    solid: rgb('ok-solid'),
  },
  warn: {
    surface: rgb('warn-surface'),
    text: rgb('warn-text'),
    border: rgb('warn-border'),
    solid: rgb('warn-solid'),
  },
  crit: {
    surface: rgb('crit-surface'),
    text: rgb('crit-text'),
    border: rgb('crit-border'),
    solid: rgb('crit-solid'),
  },
  lock: {
    DEFAULT: rgb('lock'),
    glass: rgb('lock-glass'),
    ink: rgb('lock-ink'),
    muted: rgb('lock-muted'),
  },
}

const themeCss = `
:root,
[data-theme="light"] {
  color-scheme: light;
  --c-canvas: 255 255 255;
  --c-stage: 230 235 232;
  --c-surface: 244 245 247;
  --c-surface-alt: 235 237 240;
  --c-elevated: 255 255 255;
  --c-ink: 17 18 21;
  --c-ink-muted: 102 107 115;
  --c-line: 226 229 234;
  --c-line-strong: 194 200 209;
  --c-brand: 20 21 24;
  --c-brand-ink: 255 255 255;
  --c-brand-soft: 102 107 115;
  --c-brand-tint: 236 238 242;
  --c-ok-surface: 237 247 241;
  --c-ok-text: 22 101 52;
  --c-ok-border: 198 230 211;
  --c-ok-solid: 45 147 92;
  --c-warn-surface: 254 246 231;
  --c-warn-text: 133 77 14;
  --c-warn-border: 245 222 179;
  --c-warn-solid: 217 138 22;
  --c-crit-surface: 253 239 239;
  --c-crit-text: 153 27 27;
  --c-crit-border: 245 199 199;
  --c-crit-solid: 217 68 68;
  --c-lock: 17 18 21;
  --c-lock-glass: 255 255 255;
  --c-lock-ink: 245 246 248;
  --c-lock-muted: 162 168 178;
}

[data-theme="dark"] {
  color-scheme: dark;
  --c-canvas: 13 14 17;
  --c-stage: 22 24 29;
  --c-surface: 23 25 30;
  --c-surface-alt: 34 37 44;
  --c-elevated: 34 37 44;
  --c-ink: 245 246 248;
  --c-ink-muted: 148 154 166;
  --c-line: 40 44 52;
  --c-line-strong: 68 74 86;
  --c-brand: 245 246 248;
  --c-brand-ink: 17 18 21;
  --c-brand-soft: 176 182 192;
  --c-brand-tint: 34 37 44;
  --c-ok-surface: 20 35 27;
  --c-ok-text: 134 239 172;
  --c-ok-border: 34 66 49;
  --c-ok-solid: 52 179 110;
  --c-warn-surface: 37 30 18;
  --c-warn-text: 253 230 138;
  --c-warn-border: 77 59 26;
  --c-warn-solid: 232 161 46;
  --c-crit-surface: 40 21 23;
  --c-crit-text: 252 165 165;
  --c-crit-border: 82 36 39;
  --c-crit-solid: 232 91 91;
  --c-lock: 11 12 15;
  --c-lock-glass: 26 29 36;
  --c-lock-ink: 245 246 248;
  --c-lock-muted: 148 154 166;
}

html { -webkit-text-size-adjust: 100%; }
body {
  font-family: Satoshi, ui-sans-serif, system-ui, sans-serif;
  color: rgb(var(--c-ink));
  background: rgb(var(--c-canvas));
  -webkit-font-smoothing: antialiased;
}
`

export default defineConfig({
  presets: [presetWind3()],
  theme: {
    colors: palette,
    fontFamily: {
      sans: 'Satoshi, ui-sans-serif, system-ui, sans-serif',
    },
    // Legibility floor: nothing renders below 13px.
    fontSize: {
      xs: ['13px', '18px'],
      sm: ['14px', '20px'],
      base: ['16px', '22px'],
      lg: ['18px', '24px'],
      xl: ['22px', '28px'],
      '2xl': ['26px', '30px'],
      '3xl': ['56px', '60px'],
    },
  },
  shortcuts: {
    'focus-ring': 'outline-none focus-visible:ring-3 focus-visible:ring-brand/35 focus-visible:ring-offset-1',
    'font-tech': 'font-sans tabular-nums',
    card: 'bg-surface rounded-[22px]',
    'section-title': 'text-lg font-bold text-ink leading-tight tracking-[-0.015em]',
    'screen-title': 'text-xl font-bold text-ink leading-tight tracking-[-0.02em]',
    'label-text': 'text-sm text-ink-muted',
    'btn-primary':
      'focus-ring inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-full bg-brand text-brand-ink text-base font-bold active:translate-y-px disabled:opacity-45 cursor-pointer transition-colors',
    'btn-secondary':
      'focus-ring inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-full bg-surface text-ink text-base font-bold cursor-pointer hover:bg-surface-alt transition-colors',
    'btn-elevated':
      'focus-ring inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-full bg-elevated text-ink text-sm font-bold cursor-pointer shadow-[0_1px_2px_rgba(17,18,21,0.06)] hover:bg-surface-alt transition-colors',
    'btn-ghost':
      'focus-ring inline-flex items-center gap-1.5 min-h-11 px-1.5 rounded-full text-ink text-base font-medium underline underline-offset-4 decoration-line-strong cursor-pointer',
    'btn-danger':
      'focus-ring inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-full bg-crit-surface text-crit-text text-base font-bold cursor-pointer',
    badge: 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-sm font-bold leading-5 whitespace-nowrap',
    'badge-ok': 'badge bg-ok-surface text-ok-text',
    'badge-warn': 'badge bg-warn-surface text-warn-text',
    'badge-crit': 'badge bg-crit-surface text-crit-text',
    'badge-neutral': 'badge bg-surface-alt text-ink font-medium',
    field:
      'w-full min-h-12 rounded-[16px] bg-surface px-4 text-base text-ink placeholder:text-ink-muted outline-none ring-1 ring-inset ring-line/80 focus:ring-2 focus:ring-brand/40 transition-shadow',
    chip:
      'focus-ring inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full bg-surface text-base font-medium text-ink cursor-pointer transition-colors data-[state=on]:bg-brand data-[state=on]:text-brand-ink aria-pressed:bg-brand aria-pressed:text-brand-ink',
    'tab-item':
      'focus-ring flex-1 inline-flex items-center justify-center min-h-11 px-3 rounded-full text-sm font-medium text-ink-muted cursor-pointer transition-colors data-[state=on]:bg-brand data-[state=on]:text-brand-ink data-[state=on]:font-bold',
    'option-card':
      'focus-ring flex items-center gap-3 w-full text-left min-h-12 rounded-[18px] bg-surface px-3.5 py-2 text-base text-ink cursor-pointer transition-colors data-[state=checked]:bg-brand-tint data-[state=checked]:ring-2 data-[state=checked]:ring-inset data-[state=checked]:ring-brand',
    'radio-dot':
      'shrink-0 inline-flex items-center justify-center size-5 rounded-full border-2 border-line-strong bg-elevated',
    'switch-root':
      'focus-ring relative inline-flex shrink-0 items-center w-13 h-8 rounded-full bg-line-strong transition-colors data-[state=checked]:bg-brand cursor-pointer',
    'switch-thumb':
      'block size-6 rounded-full bg-white data-[state=checked]:bg-brand-ink translate-x-1 transition-transform data-[state=checked]:translate-x-6 shadow-[0_1px_2px_rgba(17,18,21,0.22)]',
    'row-tap': 'focus-ring flex items-center gap-3 w-full min-h-12 text-left cursor-pointer',
  },
  preflights: [
    {
      getCSS: () => themeCss,
    },
  ],
})
