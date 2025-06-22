
const fs = require('fs');
const path = require('path');
const Compiler = require('./compiler');

class Builder {
  static build(srcDir, outDir, config) {
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
    
    const files = fs.readdirSync(srcDir);
    const layout = fs.readFileSync(path.join(__dirname, 'templates/layout.html'), 'utf8');

    files.forEach(file => {
      if (file.endsWith('.md')) {
        const content = fs.readFileSync(path.join(srcDir, file), 'utf8');
        const html = Compiler.compile(content);
        const final = layout
          .replace('{{title}}', config.title)
          .replace('{{content}}', html);
        
        fs.writeFileSync(path.join(outDir, file.replace('.md', '.html')), final);
      }
    });
  }
}

module.exports = Builder;
