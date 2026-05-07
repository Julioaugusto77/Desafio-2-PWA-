# FitSearch

Aplicação web para buscar exercícios físicos por grupo muscular, com suporte a PWA e salvamento de favoritos.

Projeto desenvolvido para a disciplina de Desenvolvimento Web.

---

## O que é

FitSearch permite buscar exercícios por grupo muscular (peito, costas, pernas, braços, etc.) e exibe os resultados em cards com GIF animado, músculo-alvo e equipamento necessário. O usuário pode favoritar exercícios, que ficam salvos localmente mesmo após fechar o navegador.

Os dados vêm da API **ExerciseDB** (via RapidAPI).

---

## Funcionalidades

- Busca de exercícios por grupo muscular via API ExerciseDB
- Cards com GIF animado, nome, músculo-alvo e equipamento
- Sistema de favoritos persistido no `localStorage`
- Feedback tátil (vibração) ao favoritar/desfavoritar (dispositivos móveis)
- Skeleton loading enquanto os dados carregam
- Design dark responsivo
- PWA instalável (Service Worker + Web App Manifest)

---

## Tecnologias

- HTML5
- CSS3
- JavaScript puro (sem framework)
- API: [ExerciseDB](https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb) via RapidAPI
- Service Worker (cache-first para arquivos estáticos)
- Web App Manifest

---

## Como rodar

Não é necessário instalar nada. Abra o arquivo `index.html` diretamente no navegador.

> Para que os exercícios apareçam, é preciso uma chave válida da API ExerciseDB (RapidAPI).
> A chave fica na primeira linha do `script.js`, na variável `RAPIDAPI_KEY`.

Para testar o PWA (instalação e Service Worker), sirva os arquivos via servidor local, por exemplo:

```bash
npx serve .
# ou
python3 -m http.server 8080
```

---

## Estrutura dos arquivos

```
fitsearch/
├── index.html       página principal
├── style.css        estilos (design dark, responsivo)
├── script.js        lógica da busca, favoritos e PWA
├── sw.js            Service Worker (cache-first)
├── manifest.json    Web App Manifest (instalação como PWA)
└── icons/
    └── icon.svg     ícone do app
```

---

## Como funciona

1. O usuário escolhe um grupo muscular no menu
2. Clica em **Buscar**
3. Skeletons são exibidos enquanto a requisição carrega
4. A API retorna até 20 exercícios para o grupo escolhido
5. Os cards são montados na tela com GIF, nome, músculo e equipamento
6. O usuário pode favoritar qualquer exercício clicando em ★
7. Favoritos ficam visíveis no topo da página e persistem via `localStorage`

---

## PWA

O app pode ser instalado no celular ou desktop diretamente pelo navegador (Chrome, Edge, Safari no iOS).

O Service Worker usa estratégia **cache-first** para arquivos estáticos e sempre busca da rede para chamadas à API, garantindo dados atualizados.

---

## O que aprendi fazendo esse projeto

- Como consumir APIs REST com `fetch` e autenticação por chave (RapidAPI)
- Criação dinâmica de elementos HTML via JavaScript
- Persistência de dados no cliente com `localStorage`
- Implementação de Service Worker e Web App Manifest (PWA)
- Feedback tátil com a Vibration API
- Skeleton loading para melhor experiência durante carregamento

---
