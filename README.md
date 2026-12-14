# Portfólio — Jônatas José

Portfólio pessoal de Jônatas José, desenvolvedor Full Stack Júnior. Reúne apresentação profissional, áreas de estudo e links de contato e currículo.

## Recursos

- Apresentação e seção sobre a trajetória de desenvolvimento.
- Tecnologias organizadas em front-end, back-end e boas práticas.
- Links para LinkedIn, GitHub e currículo.
- Navegação entre seções e layout adaptado a dispositivos móveis.

## Vitrine de sites

A seção `#projetos` reúne os sites publicados. Cada cartão abre o projeto em outra aba. Os filtros e o botão para ver todos os sites usam `src/js/projetos.js`. Sem JavaScript, todos os cartões ficam visíveis.

Para incluir um site, duplique um link `.project-card` no `index.html`, ajuste o título, a descrição, a categoria e o endereço. Salve uma captura em WebP de 840 × 525 pixels em `src/img/projetos/` e atualize o caminho da imagem. A contagem é automática.

## Tecnologias

O site é estático, construído com **HTML5, CSS3 e JavaScript**, e utiliza fontes do Google Fonts. Não exige instalação de dependências nem etapa de compilação.

As tecnologias citadas no conteúdo do portfólio representam áreas de estudo e atuação; a implementação deste site usa HTML, CSS e JavaScript.

## Executar localmente

Clone o repositório:

```sh
git clone https://github.com/Kalebreus/portifolio.git
cd portifolio
```

Abra `index.html` no navegador ou use a extensão Live Server do VS Code.

Se tiver Python 3 instalado, também pode iniciar um servidor local:

```sh
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Estrutura

```text
portifolio/
├── .github/          # Configurações do GitHub
├── index.html        # Conteúdo e estrutura da página
├── src/
│   ├── css/          # Estilos e reset
│   ├── img/          # Imagens do portfólio
│   └── js/           # Filtros e controles da vitrine
└── README.md
```

## Personalização

- Edite textos, navegação e links em `index.html`.
- Ajuste a identidade visual em `src/css/style.css`.
- Mantenha os arquivos de imagem em `src/img/` e atualize suas referências no HTML.

## Contato

[Jônatas José no LinkedIn](https://www.linkedin.com/in/dev-jonatas-jos%C3%A9-dos-santos-593b95398/) · [GitHub](https://github.com/Kalebreus)
