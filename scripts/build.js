const { copyFileSync, mkdirSync } = require('node:fs');

mkdirSync('dist', { recursive: true });
copyFileSync('src/hello.js', 'dist/hello.js');

console.log('Збірку завершено: dist/hello.js');
