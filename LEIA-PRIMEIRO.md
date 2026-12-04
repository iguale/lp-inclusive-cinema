# Kit inicial · LP Inclusive Cinema · Espaço Petrobras de Cinema

Este kit tem tudo para começar o novo projeto no Claude Code. Siga os passos na ordem.

**Briefing para comentários da equipe:** https://claude.ai/artifact/EwkrjuPayrMtjZ3i8PwRF2

## O que tem no kit

| Arquivo ou pasta | Para quê |
|---|---|
| `CLAUDE.md` | instruções completas do projeto, que o Claude Code lê em toda sessão |
| `LEIA-PRIMEIRO.md` | este guia |
| `materiais/release-inclusive-cinema.md` | release do projeto (texto completo) |
| `materiais/regua-logos-rouanet-2026.jpg` | régua oficial de logos (Lei Rouanet) |
| `materiais/logos/` | logos do Espaço Petrobras de Cinema (horizontal e empilhado) |
| `referencia/crime-sem-castigo/` | código final da LP de Crime Sem Castigo, a base técnica e de acessibilidade do novo projeto |
| `.gitignore` | evita subir arquivos do sistema |

## Passo a passo

1. **Crie o repositório no GitHub.** Em github.com/organizations/iguale, crie um repositório privado, por exemplo `lp-inclusive-cinema`, sem README.
2. **Dê acesso ao Claude.** Confira se o app do Claude no GitHub tem acesso ao repositório novo: em github.com/organizations/iguale/settings/installations, abra o app do Claude e inclua o repositório (ou deixe "All repositories"). Sem isso, o Claude não consegue enviar as mudanças (foi o erro 403 do projeto anterior).
3. **Suba o conteúdo do kit.** No repositório novo, use "Add file" › "Upload files" e arraste **o conteúdo** da pasta `kit-inclusive-cinema` (não a pasta em si), incluindo as subpastas. Confirme com "Commit changes".
4. **Abra uma sessão nova do Claude Code** em claude.ai/code, com o repositório `lp-inclusive-cinema` selecionado. Use o ambiente **Festival de Gramado**, que já libera o site espacopetrobrasdecinema.com.br.
5. **Cole o prompt abaixo** na primeira mensagem.

## Prompt da primeira sessão

```
Leia o CLAUDE.md inteiro e o LEIA-PRIMEIRO.md. Este projeto parte da LP de Crime Sem Castigo, que está em referencia/crime-sem-castigo/.

Antes de escrever código:
1. Me faça as perguntas das decisões em aberto da seção 0 do CLAUDE.md.
2. Me mostre o plano de pastas, as seções e o que vai reaproveitar da referência.

Depois que eu aprovar, monte o projeto, rode os testes (axe nos seis contrastes, telas de 320 a 1440 px, formulário e âncoras), faça commit e push, e publique uma prévia privada com link para eu ir comentando, como fizemos em Crime Sem Castigo.
```

## Depois da primeira sessão

- Os ajustes seguem por rodadas: você comenta, o Claude altera, testa, faz commit e push e atualiza a mesma prévia.
- Quando os insumos chegarem (cartazes, logos em SVG, textos jurídicos, endpoint), mande no chat ou suba em `materiais/` e peça para trocar os `[PREENCHER]`.
- Para fechar, peça o pacote para o desenvolvedor, como no projeto anterior: `.zip` com a pasta para publicar, README com o checklist e e-mail de entrega.
