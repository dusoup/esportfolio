# Portfólio de Eduardo Sousa

> **Todos os direitos reservados.** Este projeto está aqui apenas para consulta. Não é permitido copiar, modificar ou reutilizar o código, os textos ou o visual sem autorização por escrito. Veja o arquivo [LICENSE](LICENSE).

Site estático em HTML, CSS e JavaScript, sem etapa de build.

- `index.html`: estrutura e textos fixos
- `dados.js`: projetos, produtos, passeio, tecnologias, frases de treino e contratos fictícios
- `script.js`: interações (passeio, projetos, ícones, demonstrações, busca)
- `cena.js`: cidade 3D da abertura e modelos 3D
- `icones.js`: ícones das tecnologias (Simple Icons)
- `vendor/three.min.js`: biblioteca Three.js (licença MIT)
- `style.css`: visual e temas claro e escuro
- `img/`: telas com dados fictícios

## Rodar

A parte 3D precisa de um servidor local; abrir o arquivo direto mostra só a imagem estática.

```sh
python -m http.server 8000
```

## Publicar

No GitHub, em **Settings > Pages**, escolha **Deploy from a branch**, `main`, pasta `/ (root)`.
