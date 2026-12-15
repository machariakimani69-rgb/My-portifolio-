const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

const projectDirectory = path.join(__dirname, '..');
const outputDirectory = path.join(projectDirectory, 'dist');
fs.mkdirSync(outputDirectory, { recursive: true });

const staticPages = fs.readdirSync(projectDirectory)
  .filter((name) => /\.(?:html|css)$/i.test(name) || name === 'sw.js');
const browserScripts = [
  'account.js',
  'admin.js',
  'features.js',
  'page-shell.js',
  'portfolio-api.js',
  'script.js',
];

for (const name of [...staticPages, ...browserScripts]) {
  const sourcePath = path.join(projectDirectory, name);
  const outputPath = path.join(outputDirectory, name);
  if (/\.js$/i.test(name)) {
    const result = esbuild.transformSync(fs.readFileSync(sourcePath, 'utf8'), {
      loader: 'js',
      minify: true,
      target: 'es2020',
    });
    fs.writeFileSync(outputPath, result.code);
  } else if (/\.css$/i.test(name)) {
    const result = esbuild.transformSync(fs.readFileSync(sourcePath, 'utf8'), {
      loader: 'css',
      minify: true,
    });
    fs.writeFileSync(outputPath, result.code);
  } else {
    fs.copyFileSync(sourcePath, outputPath);
  }
}

for (const directory of ['assets', 'myimages', 'public']) {
  const sourceDir = path.join(projectDirectory, directory);
  if (fs.existsSync(sourceDir)) {
    fs.cpSync(sourceDir, path.join(outputDirectory, directory), { recursive: true });
  }
}

const configuredApiBaseUrl = (process.env.PORTFOLIO_API_BASE_URL || '').trim();
if (configuredApiBaseUrl) {
  let apiBaseUrl;
  try {
    apiBaseUrl = new URL(configuredApiBaseUrl);
  } catch {
    throw new Error('PORTFOLIO_API_BASE_URL must be an HTTPS origin without a path.');
  }
  if (apiBaseUrl.protocol !== 'https:' || apiBaseUrl.origin !== configuredApiBaseUrl) {
    throw new Error('PORTFOLIO_API_BASE_URL must be an HTTPS origin without a path.');
  }
}
fs.writeFileSync(
  path.join(outputDirectory, 'portfolio-api-config.js'),
  `window.PORTFOLIO_API_BASE_URL = ${JSON.stringify(configuredApiBaseUrl)};\n`,
);

esbuild.buildSync({
  entryPoints: [path.join(projectDirectory, 'lucide-icons.js')],
  outfile: path.join(outputDirectory, 'lucide.min.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020',
});

const chartOutput = path.join(outputDirectory, 'vendor', 'chart.js');
fs.mkdirSync(path.dirname(chartOutput), { recursive: true });
fs.copyFileSync(
  path.join(projectDirectory, 'node_modules', 'chart.js', 'dist', 'chart.umd.js'),
  chartOutput,
);
