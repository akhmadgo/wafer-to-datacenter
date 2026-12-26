// Small local web server. Run directly, or require() it from the tests.
const http = require('http'), fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.jpg': 'image/jpeg' };
exports.serve = port => new Promise((ok, no) => {
  const s = http.createServer((q, r) => {
    let f; try { f = path.join(root, decodeURIComponent(q.url.split('?')[0])) } catch { r.writeHead(400); return r.end() }
    if (f === root + path.sep) f = path.join(root, 'index.html');
    if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end() }
    r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r)
  });
  s.on('error', no); s.listen(port, '127.0.0.1', () => ok(s))
});
if (require.main === module) exports.serve(+process.env.PORT || 8080).then(s => console.log('Open http://127.0.0.1:' + s.address().port));
