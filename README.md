# Eternal Lands 2027

Portal visual fictício multipágina, executado localmente.

## Abrir

Abra `index.html` no navegador. Todos os estilos, scripts e demais arquivos ficam na pasta raiz do projeto.
Nenhuma instalação ou conexão à internet é necessária.

## Páginas

- Início apresenta o universo e indicadores globais.
- Gameplay 3D abre o Vale de Aurora, com passeio cinematográfico, controles
  manuais, minimapa, vestuário equipável, criaturas amigáveis, cristais e
  gravação WebM quando suportada. Inclui indicadores econômicos e o marketplace
  pesquisável e paginado. A cinemática abre na batalha de chefes, com nove cenas.
  Use 07 a 09 para a batalha dos dragões, 04 a 06 para cidade e armadura,
  e 01 a 03 para as masmorras. “Voltar à exploração”
  retorna ao Vale de Aurora.
- Marketplace reúne 216 modelos com ilustrações vetoriais, destaques, busca,
  filtros, favoritos e históricos simulados de vendas com carteiras fictícias
  abreviadas. Os links externos abrem as páginas iniciais de OpenSea e Magic Eden.
- O catálogo contém 3.346 anúncios locais paginados, de 234.578 itens totais
  simulados no jogo. Cada anúncio inclui modelo,
  preço em ÉT, vendedor e data e hora. A busca também aceita nomes de vendedores.
  Os horários são exibidos no fuso do navegador. Cada vendedor mantém nome,
  retrato vetorial e carteira fictícia consistentes. Os dados estão em `players.json`.
- Economia mostra índices, circulação e distribuição por reino.
- Atividade organiza eventos em uma linha do tempo.
- Comunidade reúne eventos, conversas, votação local e canais fictícios após a
  seleção de um perfil demonstrativo.
- Downloads simula progresso para Windows, macOS e Linux.
- Área do jogador apresenta inventário e favoritos de exemplo.
- Regras e transparência descreve as premissas da demonstração.

## Limites

Os números, canais, contas e eventos são fictícios. ÉT tem paridade visual de US$ 1
no cenário, sem conversão real. Não há autenticação, coleta de senhas, integração
com redes públicas, transações financeiras ou instaladores.
Os favoritos usam o armazenamento local do navegador quando disponível.
Votos, reações e participações simuladas também são salvos localmente.
Os itens não estão listados nas plataformas externas.

O cenário de gameplay é procedural e usa WebGL. Arraste para girar a câmera,
use WASD ou as setas para andar, Shift para correr e E para interagir. A gravação
de até 30 segundos captura a cena 3D sem a interface sobreposta.

A expedição registra localmente a aparência, os cristais e os vínculos quando
o armazenamento do navegador está disponível. Os valores de ÉT são fictícios,
sem resgate em dinheiro. O fluxo conecta o portal, a cena 3D, a trilha de
progresso e a central de downloads simulados.

## Desenvolvimento

Os estilos e scripts ficam na raiz do projeto. Com Node.js, execute `node test.cjs`
para verificar a lógica das páginas. `node prepare.cjs` recria os arquivos HTML.
O arquivo `listings.json` contém os anúncios completos. A cópia
`listings.js` permite abrir o marketplace diretamente por arquivo local.
Execute `node generate-listings.cjs` para gerar novamente os anúncios e atualizar
os horários em relação ao momento da geração.
