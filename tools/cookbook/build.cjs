const fs = require('fs'),
  path = require('path'),
  esbuild = require('esbuild');
const read = (f) => fs.readFileSync(f, 'utf8');
const readAsset = (f) => read('src/assets/' + f + '.svg');
const icon = (name) =>
  'data:image/svg+xml;base64,' +
  Buffer.from(readAsset(name)).toString('base64');
const dir = __dirname;
const sprites = ['kitchen', 'russian', 'traditional', 'meals']
  .map((name) =>
    readAsset(name)
      .replace(/<svg[^>]*>/, '')
      .replace('</svg>', ''),
  )
  .join('\n');
const prince = read(dir + '/prince.svg');
const fonts = [
  ['@fontsource/dela-gothic-one', 'dela-gothic-one', '400', 'Dela'],
  ['@fontsource-variable/onest', 'onest', 'wght', 'Onest'],
]
  .map(
    ([pkg, font, w, display]) =>
      ['latin', 'cyrillic']
        .map((language) => {
          const b64 = fs
            .readFileSync(
              'node_modules/' +
                pkg +
                '/files/' +
                font +
                '-' +
                language +
                '-' +
                w +
                '-normal.woff2',
            )
            .toString('base64');
          return (
            '@font-face{font-family:' +
            display +
            ';font-weight:' +
            (w === 'wght' ? '100 900' : '400') +
            ';font-style:normal;font-display:swap;src:url(data:font/woff2;base64,' +
            b64 +
            ') format("woff2");unicode-range:' +
            (language === 'latin'
              ? 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
              : 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116') +
            '}'
          );
        })
        .join('\n') +
      '\n/* ' +
      read('node_modules/' + pkg + '/LICENSE') +
      ' */',
  )
  .join('\n');
const js = esbuild.buildSync({
  stdin: {
    resolveDir: process.cwd(),
    contents: read(dir + '/book.ts'),
    loader: 'ts',
  },
  platform: 'browser',
  format: 'iife',
  tsconfig: 'tsconfig.json',
  bundle: true,
  target: 'es2020',
  write: false,
  charset: 'utf8',
  minify: true,
}).outputFiles[0].text;
const css = read(dir + '/book.css')
  .replaceAll('$CLOTH', icon('gingham'))
  .replaceAll('$CREST', icon('table-crest'));
const html = read(dir + '/template.html')
  .replace('$SPRITES', () => sprites)
  .replace('$PRINCE', () => prince)
  .replace('$FAV', icon('lemon-sprig'))
  .replace('$STYLE', () => fonts + '\n' + css)
  .replace('$SCRIPT', () => js);
fs.writeFileSync(path.resolve('docs/recipe-book.html'), html);
console.log(
  'docs/recipe-book.html · ' +
    Math.ceil(Buffer.byteLength(html) / 1024) +
    ' КБ',
);
