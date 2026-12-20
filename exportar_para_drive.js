// exportar_para_drive.js
// Rode na raiz do projeto Next.js com: node exportar_para_drive.js
// Opcional: passe a pasta do Google Drive como argumento, ex:
// node exportar_para_drive.js "G:/Meu Drive/SiteBioflow"

const fs = require('fs');
const path = require('path');

const ROOT_DIR = process.cwd();
const OUT_DIR = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(ROOT_DIR, '_drive_txt');

const EXTENSOES_VALIDAS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '.css',
  '.prisma',
  '.json',
  '.md',
]);

const PASTAS_IGNORADAS = new Set([
  'node_modules',
  '.next',
  '.git',
  '.vercel',
  'dist',
  'build',
  'out',
  '_drive_txt',
  'public',
]);

const ARQUIVOS_IGNORADOS = new Set([
  'package-lock.json',
  'yarn.lock',
  'pnpm-lock.yaml',
  'tsconfig.tsbuildinfo',
  'exportar_para_drive.js',
]);

function listarArquivos(dir, lista = []) {
  if (!fs.existsSync(dir)) return lista;
  const itens = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of itens) {
    const fullPath = path.join(dir, item.name);
    if (item.isDirectory()) {
      if (!PASTAS_IGNORADAS.has(item.name)) {
        listarArquivos(fullPath, lista);
      }
    } else if (item.isFile()) {
      const ext = path.extname(item.name).toLowerCase();
      if (EXTENSOES_VALIDAS.has(ext) && !ARQUIVOS_IGNORADOS.has(item.name)) {
        lista.push(fullPath);
      }
    }
  }
  return lista;
}

function classificarArquivo(relPath) {
  const norm = relPath.replace(/\\/g, '/');
  if (norm.startsWith('app/api/') || norm.startsWith('src/app/api/')) {
    return 'APIS';
  }
  if (norm.startsWith('app/') || norm.startsWith('src/app/')) {
    return 'APP_PAGINAS';
  }
  return 'COMPONENTS_LIB_CONFIG';
}

function main() {
  const arquivos = listarArquivos(ROOT_DIR).sort();

  const grupos = {
    APP_PAGINAS: [],
    APIS: [],
    COMPONENTS_LIB_CONFIG: [],
  };

  for (const filePath of arquivos) {
    const relPath = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');
    const grupo = classificarArquivo(relPath);
    const conteudo = fs.readFileSync(filePath, 'utf8');
    grupos[grupo].push(
      `\n================================================================================\n` +
      `ARQUIVO: ${relPath}\n` +
      `================================================================================\n` +
      conteudo +
      `\n`
    );
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const mapaSaida = [
    ['APP_PAGINAS', 'SITE_CODIGO_APP_PAGINAS.txt'],
    ['APIS', 'SITE_CODIGO_APIS.txt'],
    ['COMPONENTS_LIB_CONFIG', 'SITE_CODIGO_COMPONENTS_LIB.txt'],
  ];

  const dataHora = new Date().toISOString();
  for (const [chave, nomeArquivo] of mapaSaida) {
    const destino = path.join(OUT_DIR, nomeArquivo);
    const cabecalho =
      `BIOFLOW - EXPORTACAO CONSOLIDADA (${chave})\n` +
      `Gerado em: ${dataHora}\n` +
      `Total de arquivos: ${grupos[chave].length}\n`;
    fs.writeFileSync(destino, cabecalho + grupos[chave].join(''), 'utf8');
    console.log(`Gerado: ${destino} (${grupos[chave].length} arquivos)`);
  }
}

main();
