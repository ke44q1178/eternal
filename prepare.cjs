const fs=require('node:fs'),path=require('node:path');
const root=__dirname;
const pages={index:'Realm Portal',marketplace:'Marketplace',economia:'Economy',atividade:'Activity',comunidade:'Community',downloads:'Downloads',jogador:'Player Area',regras:'Rules and Transparency'};
for(const [file,title] of Object.entries(pages)){
  const listingsScript=file==='marketplace'?'<script src="assets/players.js"></script><script src="assets/player-portraits.js"></script><script src="assets/listings.js"></script>':'';
  const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#090f1a"><title>${title} · Eternal Lands 2027</title>
<link rel="stylesheet" href="assets/site.css"><link rel="stylesheet" href="assets/market-community.css"><link rel="stylesheet" href="assets/reward-demo.css"></head>
<body data-page="${file}"><div id="shell"></div><main id="app" class="container"></main><div id="foot"></div>
<div id="modalRoot"></div><div id="toast" class="toast" role="status" hidden></div>
<script src="assets/data.js"></script><script src="assets/market-data.js"></script><script src="assets/market-art.js"></script><script src="assets/visuals.js"></script><script src="assets/expedition.js"></script><script src="assets/channels.js"></script>${listingsScript}<script src="assets/reward-template.js"></script><script src="assets/site.js"></script><script src="assets/reward-demo.js"></script></body></html>`;
  fs.writeFileSync(path.join(root,file+'.html'),html);
}
console.log('Pages and assets prepared.');
