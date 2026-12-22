// Local SVG brand marks. No external requests are needed to display them.
const socialMarks = {
  discord: '<path fill="currentColor" d="M19.7 5.3a18.2 18.2 0 0 0-4.5-1.4l-.6 1.2a16.7 16.7 0 0 0-5.2 0l-.6-1.2a18.3 18.3 0 0 0-4.5 1.4C1.5 9.5.7 13.6 1.1 17.6a18.5 18.5 0 0 0 5.5 2.8l1.1-1.8-1.6-.8.4-.3a13.8 13.8 0 0 0 11 0l.4.3-1.6.8 1.1 1.8a18.5 18.5 0 0 0 5.5-2.8c.5-4.6-.8-8.7-3.2-12.3ZM8.3 15.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm7.4 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z"/>',
  x: '<path fill="currentColor" d="M18.9 1.15h3.68l-8.04 9.19L24 22.84h-7.4l-5.8-7.59-6.64 7.59H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.53h2.04L6.49 3.05H4.3Z"/>',
  instagram: '<g fill="none" stroke="currentColor" stroke-width="2.1"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.2"/></g><circle cx="17.5" cy="6.7" r="1.3" fill="currentColor"/>',
  youtube: '<path fill="#ff0033" d="M22.7 7.1a3 3 0 0 0-2.1-2.2C18.7 4.4 12 4.4 12 4.4s-6.7 0-8.6.5a3 3 0 0 0-2.1 2.2 30 30 0 0 0 0 9.8 3 3 0 0 0 2.1 2.2c1.9.5 8.6.5 8.6.5s6.7 0 8.6-.5a3 3 0 0 0 2.1-2.2 30 30 0 0 0 0-9.8Z"/><path fill="white" d="m9.6 8.3 6.2 3.7-6.2 3.7Z"/>',
  twitch: '<path fill="currentColor" d="M3 1 1 5v15h5v4h4l4-4h4l5-5V1H3Zm18 13-4 4h-4l-3 3v-3H5V3h16v11Z"/><path fill="currentColor" d="M11 7h2v6h-2zm5 0h2v6h-2z"/>',
  tiktok: '<path fill="#25f4ee" transform="translate(-.7 .5)" d="M14 1h3.3c.3 2.7 1.9 4.2 4.5 4.6v3.3a9 9 0 0 1-4.6-1.4v8.1a6.7 6.7 0 1 1-6.7-6.7h1v3.5a3.4 3.4 0 1 0 2.5 3.3V1Z"/><path fill="#fe2c55" transform="translate(.7 -.3)" d="M14 1h3.3c.3 2.7 1.9 4.2 4.5 4.6v3.3a9 9 0 0 1-4.6-1.4v8.1a6.7 6.7 0 1 1-6.7-6.7h1v3.5a3.4 3.4 0 1 0 2.5 3.3V1Z"/><path fill="currentColor" d="M14 1h3.3c.3 2.7 1.9 4.2 4.5 4.6v3.3a9 9 0 0 1-4.6-1.4v8.1a6.7 6.7 0 1 1-6.7-6.7h1v3.5a3.4 3.4 0 1 0 2.5 3.3V1Z"/>'
};
function socialMark(name) {
  return `<svg class="brandSocialMark brandSocialMark--${name}" width="24" height="24" viewBox="0 0 24 24" fill-rule="evenodd" aria-hidden="true" focusable="false">${socialMarks[name]}</svg>`;
}
window.ELChannels=[
  ['Discord',socialMark('discord'),'#9da9ff','eternallands.realm','Community and live events'],
  ['X / Twitter',socialMark('x'),'#c9d3e2','EternalLandsRealm','Realm news and announcements'],
  ['Instagram',socialMark('instagram'),'#e99aba','eternallands.realm','World art and stories'],
  ['YouTube',socialMark('youtube'),'#f58d8d','Eternal Lands Realm','Videos and updates'],
  ['Twitch',socialMark('twitch'),'#b99aff','EternalLandsLive','Universe livestreams'],
  ['TikTok',socialMark('tiktok'),'#72e5d0','EternalLandsRealm','Community clips']
];
