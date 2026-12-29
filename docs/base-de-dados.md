# Base de dados futura

O site já separa conteúdo de layout. Tudo o que o proprietário edita está em `src/content/`, e `src/content.config.ts` valida cada campo. As tabelas abaixo espelham essas coleções, então a migração troca a origem dos dados sem refazer as páginas.

## Caminhos possíveis

| | Painel sobre os arquivos | Banco de dados com painel |
|---|---|---|
| O que é | Tela em `/admin` que edita os arquivos deste repositório (Sveltia CMS ou Decap CMS, por exemplo) | MySQL na hospedagem e um painel próprio ou pronto |
| Publicação | Cada alteração gera o site de novo, em poucos minutos | Imediata ou por nova geração do site |
| Manutenção | Sem servidor e sem banco para atualizar | Atualizações de segurança, cópias e senhas |
| Quando usar | Um ou dois editores: blog, agenda e fotos | Inscrição e pagamento no site, controle de vagas, área do aluno |

Recomendação: começar pelo painel sobre os arquivos. Passar ao banco quando houver algo que só ele resolve, como vagas atualizadas a cada inscrição.

## Tabelas (MySQL 8 ou MariaDB 10.6+)

O arquivo [`esquema.sql`](esquema.sql) cria tudo.

| Coleção atual | Tabela | Observação |
|---|---|---|
| `atividades/*.md` | `atividades` | `slug` é o nome do arquivo e o endereço da página. Listas (perfis, conteúdo, inclui) ficam em JSON |
| `agenda/*.md` | `turmas` | Aponta para uma atividade. Já prevê o total de vagas. Não importar `agenda/exemplos/`, que são datas inventadas |
| `blog/*.md` | `posts` | `rascunho` ou `publicado`, com data de publicação |
| `galeria.json` | `fotos` | A posição na lista vira a coluna `ordem` |
| `equipe.json` | `equipe` | |
| `marcos.json` | `marcos` | Linha do tempo |
| (novo) | `usuarios` | Quem entra no painel. Guarda só o hash da senha |
| (novo) | `midias` | Um registro por imagem, com texto alternativo e crédito obrigatórios |

Inscrições não estão no esquema de propósito. Elas trazem dados pessoais e, em atividade de aventura, dados de saúde. Antes de criar essa tabela é preciso definir finalidade, prazo de guarda e acesso, conforme a LGPD.

## Como migrar

1. Criar as tabelas e importar os arquivos de `src/content/`.
2. Em `src/content.config.ts`, trocar `glob()` e `file()` por um carregador que leia do banco e devolva os mesmos campos.
3. Gerar o site de novo a cada publicação feita no painel.
4. Manter os `slug` iguais. Eles são os endereços das páginas, e o Google os conhece.
