const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '../..'), ts = require('typescript');
const walk = dir => fs.readdirSync(dir, {withFileTypes:true}).flatMap(item => item.isDirectory() ? walk(path.join(dir,item.name)) : [path.join(dir,item.name)]);
module.exports = function createLoader() {
  const cache = new Map();
  function load(name) {
    if (cache.has(name)) return cache.get(name);
    const exports = {}; cache.set(name,exports);
    const file = path.join(root,'src', name + (fs.existsSync(path.join(root,'src',name+'.ts')) ? '.ts' : '.tsx'));
    let source = fs.readFileSync(file,'utf8').replaceAll('import.meta.env.DEV','false');
    source = source.replace(/import\.meta\.glob<string>\(([\s\S]*?)\}\)/g, (_, pattern) => JSON.stringify(Object.fromEntries(walk(path.join(root,'src/assets')).filter(file => pattern.includes('echoes') ? file.includes('echoes') : pattern.includes('sonata') ? file.includes('sonata') : pattern.includes('forte') ? file.includes('forte') : pattern.includes('splashes') ? file.includes('splashes') : pattern.includes('-icon') ? file.includes('-icon') : file.includes('characters') || file.includes('gameicons')).map(file => ['./'+path.relative(path.join(root,'src'),file).replaceAll('\\','/'),'opaque:'+file]))));
    const code = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}}).outputText;
    vm.runInNewContext(code,{exports,console,crypto:require('node:crypto').webcrypto,fetch:global.fetch,require:request=>request.startsWith('.') ? load(path.posix.normalize(path.posix.join(path.posix.dirname(name),request))) : require(request)});
    return exports;
  }
  return load;
};
