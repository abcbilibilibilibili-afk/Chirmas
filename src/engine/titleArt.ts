import type { Locale } from '../types';
import { t } from '../data/i18n';

export function renderHeroTitle(container: HTMLElement, locale: Locale): void {
  const copy = t(locale);
  container.innerHTML = '';

  if (locale === 'en' || locale === 'zh') {
    const h1 = document.createElement('h1');
    h1.className = 'title-svg-wrap';
    h1.setAttribute('aria-label', copy.heroAlt);
    h1.innerHTML = `
      <svg class="title-svg" viewBox="0 0 640 310" role="img" aria-label="${copy.heroAlt}">
        <defs>
          <linearGradient id="goldTitleGrad" x1="0%" y1="8%" x2="10%" y2="96%">
            <stop offset="0%" stop-color="#ffcb68"/>
            <stop offset="28%" stop-color="#fff4d4"/>
            <stop offset="50%" stop-color="#f2c063"/>
            <stop offset="72%" stop-color="#fff1c9"/>
            <stop offset="100%" stop-color="#d99a3e"/>
          </linearGradient>
          <linearGradient id="goldSheen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="rgba(255,220,145,0.1)"/>
            <stop offset="50%" stop-color="rgba(255,245,210,0.92)"/>
            <stop offset="100%" stop-color="rgba(255,220,145,0.1)"/>
          </linearGradient>
          <filter id="goldGlow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#1a0d00" flood-opacity="0.72"/>
            <feDropShadow dx="0" dy="0" stdDeviation="8" flood-color="#ffcf75" flood-opacity="0.32"/>
          </filter>
        </defs>
        <g filter="url(#goldGlow)">
          <!-- Ornate flourishes -->
          <path d="M98 118 C132 76, 198 56, 250 74" fill="none" stroke="url(#goldSheen)" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
          <path d="M412 68 C474 44, 540 58, 570 98" fill="none" stroke="url(#goldSheen)" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
          <path d="M126 248 C196 286, 360 284, 488 228" fill="none" stroke="url(#goldTitleGrad)" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
          <path d="M168 258 C236 276, 336 272, 412 248" fill="none" stroke="url(#goldSheen)" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
          <text
            x="315"
            y="138"
            text-anchor="middle"
            font-family="'Great Vibes', 'Snell Roundhand', 'Brush Script MT', cursive"
            font-size="146"
            fill="url(#goldTitleGrad)"
            stroke="rgba(255,244,210,0.28)"
            stroke-width="0.9"
          >Merry</text>
          <text
            x="325"
            y="246"
            text-anchor="middle"
            font-family="'Great Vibes', 'Snell Roundhand', 'Brush Script MT', cursive"
            font-size="136"
            fill="url(#goldTitleGrad)"
            stroke="rgba(255,244,210,0.28)"
            stroke-width="0.9"
          >Christmas</text>
        </g>
        <!-- Four-point twinkling sparkles -->
        <path class="spark s1" d="M142 66 l3 11 11 3 -11 3 -3 11 -3 -11 -11 -3 11 -3z" fill="#fff6db"/>
        <path class="spark s2" d="M510 52 l2.5 9 9 2.5 -9 2.5 -2.5 9 -2.5 -9 -9 -2.5 9 -2.5z" fill="#ffdf9e"/>
        <path class="spark s3" d="M98 186 l2 8 8 2 -8 2 -2 8 -2 -8 -8 -2 8 -2z" fill="#fff1c8"/>
        <path class="spark s4" d="M548 214 l2.5 9 9 2.5 -9 2.5 -2.5 9 -2.5 -9 -9 -2.5 9 -2.5z" fill="#ffe6b2"/>
      </svg>
    `;
    container.appendChild(h1);
    return;
  }

  const h1 = document.createElement('h1');
  h1.className = 'title-text-h1';
  h1.textContent = copy.heroAlt;
  container.appendChild(h1);
}
