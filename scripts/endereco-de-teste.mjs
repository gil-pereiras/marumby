import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Versão de aprovação em um endereço que não é o do site, como
 * https://gil-pereiras.github.io/marumby. Lá o site fica em uma subpasta, então os
 * caminhos que começam com "/" ganham o nome dela na frente. O site definitivo não passa por aqui.
 */
export default function enderecoDeTeste(endereco) {
  const teste = new URL(endereco);
  const pasta = teste.pathname.replace(/\/+$/, '');
  const inteiro = teste.origin + pasta;
  const css = (s) => s.replace(/url\((["']?)\/(?!\/)/g, `url($1${pasta}/`);
  const html = (s, site) =>
    css(s)
      .replace(/(\s(?:href|src|content|poster)=["'])\/(?!\/)/g, `$1${pasta}/`)
      .replace(/(\ssrcset=")([^"]+)/g, (_, atributo, lista) => atributo + lista.replace(/(^|,\s*)\/(?!\/)/g, `$1${pasta}/`))
      // Imagem que aparece ao compartilhar o link. A biblioteca (_docs) continua no site atual.
      .replaceAll(`${site}/_astro/`, `${inteiro}/_astro/`);

  let site = '';
  return {
    name: 'endereco-de-teste',
    hooks: {
      'astro:config:done': ({ config }) => { site = config.site.replace(/\/+$/, ''); },
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        for (const nome of await readdir(raiz, { recursive: true })) {
          const troca = nome.endsWith('.html') ? html : nome.endsWith('.css') ? css : null;
          if (!troca) continue;
          const arquivo = join(raiz, nome);
          await writeFile(arquivo, troca(await readFile(arquivo, 'utf8'), site));
        }
        logger.info(`Versão de aprovação para ${inteiro}/`);
      },
    },
  };
}
