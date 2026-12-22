const fs=require('node:fs'),path=require('node:path');
const root=__dirname;
const pages={index:'Realm Portal',marketplace:'Marketplace',economia:'Economy',atividade:'Activity',comunidade:'Community',downloads:'Downloads',jogador:'Player Area',regras:'Rules and Transparency'};
for(const [file,title] of Object.entries(pages)){
  const listingsScript=file==='marketplace'?'<script src="players.js"></script><script src="player-portraits.js"></script><script src="listings.js"></script>':'';
  const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#090f1a"><title>${title} · Eternal Lands 2027</title>
<link rel="stylesheet" href="site.css"><link rel="stylesheet" href="market-community.css"><link rel="stylesheet" href="reward-demo.css"></head>
<body data-page="${file}"><div id="shell"></div><main id="app" class="container"></main><div id="foot"></div>
<div id="modalRoot"></div><div id="toast" class="toast" role="status" hidden></div>
<script src="data.js"></script><script src="market-data.js"></script><script src="market-art.js"></script><script src="visuals.js"></script><script src="expedition.js"></script><script src="channels.js"></script>${listingsScript}<script src="reward-template.js"></script><script src="site.js"></script><script src="reward-demo.js"></script></body></html>`;
  fs.writeFileSync(path.join(root,file+'.html'),html);
}
console.log('Pages prepared.');
