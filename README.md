# Marumby Montanhismo

Site da [Marumby Montanhismo](https://marumby.tur.br), escola de montanhismo na Serra do Mar do Paraná. Páginas estáticas feitas com [Astro](https://astro.build), sem banco de dados, cookies ou rastreadores.

## Rodar no computador

Requer Node.js 22.23.4 ou mais novo da linha 22, ou uma versão LTS posterior.

```bash
npm install
```

```bash
npm run dev
```

O site abre em http://localhost:4321. `npm run check` procura erros e `npm run build` gera a versão final na pasta `dist/`.

## Atualizar o conteúdo

| O que | Onde | Como |
|---|---|---|
| Turma ou evento | `src/content/agenda/` | Copie `_modelo.md`, dê outro nome sem `_` no início e preencha. Veja [Agenda](#agenda) |
| Texto do blog | `src/content/blog/` | Copie `_modelo.md`. Com `rascunho: true` o texto não aparece. Pontuação, aspas e endereços saem como foram escritos |
| Foto da galeria | `src/assets/fotos/` e `src/content/galeria.json` | Salve a foto (até 1600 px de largura) e acrescente um item no arquivo. A ordem do arquivo é a ordem na página |
| Capacitação ou palestra | `src/content/atividades/` | Um arquivo por página |
| Equipe e linha do tempo | `src/content/equipe.json` e `marcos.json` | |
| Telefone, e-mail, redes | `src/lib/site.ts` | |

Se faltar um campo ou uma data estiver errada, `npm run build` para e diz qual arquivo corrigir.

### Agenda

A página da agenda mostra as cinco turmas mais recentes; as anteriores ficam no botão "Cinco anteriores". Na página inicial e na página de cada capacitação aparecem só as que ainda não passaram.

**As 13 datas de `src/content/agenda/exemplos/` são inventadas**, para ver o formato da página. Elas aparecem em `npm run dev` e nunca entram no site gerado por `npm run build`. Enquanto não houver turma de verdade, o site publicado mostra no lugar delas quando cada atividade costuma acontecer. Ao cadastrar a primeira turma, os exemplos deixam de aparecer, e a pasta pode ser apagada.

Para gerar uma versão de conferência com os exemplos, que não deve ir para o ar:

```bash
EXEMPLOS=1 npm run build
```

## Endereço de teste no GitHub

A cada mudança no ramo principal, `.github/workflows/pagina-de-teste.yml` põe uma versão de aprovação em https://gil-pereiras.github.io/marumby/. Ela mostra as datas de exemplo da agenda e pede aos buscadores que não a listem, mas qualquer pessoa com o link consegue abrir.

Para ligar: em **Settings > Pages**, no campo **Source**, escolha **GitHub Actions**. No plano gratuito do GitHub, o repositório precisa ser público. Para desligar, apague esse arquivo e despublique a página no mesmo lugar.

## Publicar

1. **Faça uma cópia completa do site atual** antes de tudo.
2. Rode `npm run check` e `npm run build`.
3. Envie o conteúdo de `dist/` para a pasta pública da hospedagem, inclusive o arquivo oculto `.htaccess`.
4. **Mantenha no servidor a pasta `_docs/` do site antigo.** A biblioteca do blog aponta para os PDFs dela.
   Dela podem sair os documentos da antiga área de Trabalho Seguro: `ambiente.doc`, `consequencias.doc`, `fundamentos.doc`, `nr-35.pdf` e `sindrome.doc`.
5. Apague as páginas antigas da raiz e confira se um endereço antigo leva à página nova.

`public/.htaccess` redireciona os endereços antigos para os novos, para que links e posições no Google não se percam. Ele funciona em servidores Apache e LiteSpeed.

## Próxima etapa

[`docs/base-de-dados.md`](docs/base-de-dados.md) traz o modelo de dados e compara um painel sobre os arquivos com um banco de dados.
