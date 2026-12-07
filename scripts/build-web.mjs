// Builds www/ for the Android app.
// - index.html: the home screen (list of brew days, import, alarm test)
// - brew.html:  made from the same brew-day template the brewing log uses for its offline file.
//               The placeholders become empty slots that are filled from the imported file.
// - vendor/:    Capacitor core and plugins as plain scripts (no bundler needed)
import { mkdirSync, readFileSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const www = join(root, 'www');
rmSync(www, { recursive: true, force: true });
mkdirSync(join(www, 'vendor'), { recursive: true });
mkdirSync(join(www, 'img'), { recursive: true });

// Same number as the Android versionName in android/app/build.gradle and the release tag.
const run = process.env.GITHUB_RUN_NUMBER;
const version = run ? '1.0.' + run : 'utvikling';
writeFileSync(join(www, 'version.js'), 'window.HGB_VERSION = ' + JSON.stringify(version) + ';\n');

copyFileSync(join(root, 'web-src/index.html'), join(www, 'index.html'));
copyFileSync(join(root, 'web-src/tools.html'), join(www, 'tools.html'));
// The page the app shows when the log on the PC can't be reached (capacitor.config.json server.errorPath)
copyFileSync(join(root, 'web-src/offline.html'), join(www, 'offline.html'));
copyFileSync(join(root, 'web-src/logo.jpg'), join(www, 'img/logo.jpg'));
const vendor = {
  'capacitor.js': 'node_modules/@capacitor/core/dist/capacitor.js',
  'local-notifications.js': 'node_modules/@capacitor/local-notifications/dist/plugin.js',
  'clipboard.js': 'node_modules/@capacitor/clipboard/dist/plugin.js',
  'share.js': 'node_modules/@capacitor/share/dist/plugin.js'
};
for (const [to, from] of Object.entries(vendor)) {
  // Drop the source map comment, the maps are not shipped.
  writeFileSync(join(www, 'vendor', to), readFileSync(join(root, from), 'utf8').replace(/\/\/# sourceMappingURL=.*$/m, ''));
}

let t = readFileSync(join(root, 'web-src/bryggedag-mal.html'), 'utf8');
const must = (needle) => { if (!t.includes(needle)) throw new Error('Fant ikke i malen: ' + needle); };

// In the app the brew page is dark unless the user picked something else on the home screen.
must("/*default-theme*/'auto'");
t = t.replace("/*default-theme*/'auto'", "/*default-theme*/'dark'");

must('<title>__TITLE__</title>');
t = t.replace('<title>__TITLE__</title>', '<title>Bryggedag</title>');

must('<script type="application/json" id="hgbPayload">__PAYLOAD__</script>');
t = t.replace('<script type="application/json" id="hgbPayload">__PAYLOAD__</script>', '');

must('<script>const DATA = __DATA__;</script>');
t = t.replace('<script>const DATA = __DATA__;</script>', `<script src="vendor/capacitor.js"></script>
<script src="vendor/local-notifications.js"></script>
<script src="vendor/clipboard.js"></script>
<script src="vendor/share.js"></script>
<script>
var HGB_P = null;
try { HGB_P = JSON.parse(localStorage.getItem('hgb-file-' + new URLSearchParams(location.search).get('id'))); } catch (e) {}
if (!HGB_P || !HGB_P.DATA) { location.replace('index.html'); }
else (function(){
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT), list = [];
  while (w.nextNode()) list.push(w.currentNode);
  list.forEach(function(c){
    var m = /^slot:(\\w+)$/.exec(c.nodeValue); if (!m) return;
    var tp = document.createElement('template'); tp.innerHTML = HGB_P[m[1]] || '';
    c.parentNode.replaceChild(tp.content, c);
  });
  var tt = document.createElement('textarea'); tt.innerHTML = HGB_P.TITLE || 'Bryggedag'; document.title = tt.value;
})();
const DATA = HGB_P ? HGB_P.DATA : { id:'-', no:0, mash:[], adds:[], boilMin:60, t:{}, eq:{} };
</script>`);

for (const k of ['BREWERY', 'H1', 'SUB', 'TARGETS', 'ADDS_STATIC', 'STEPS', 'MEAS', 'REST']) {
  must(`__${k}__`);
  t = t.split(`__${k}__`).join(`<!--slot:${k}-->`);
}
if (/__[A-Z_]+__/.test(t)) throw new Error('Plassholder igjen i malen: ' + t.match(/__[A-Z_]+__/)[0]);

// A way back to the list at the top of the page.
must('<header>');
t = t.replace('<header>', '<header><div style="display:flex;justify-content:space-between;margin-bottom:6px"><a href="index.html" style="color:var(--gold);font-size:15px;text-decoration:none">‹ Alle bryggedager</a><a href="tools.html" style="color:var(--gold);font-size:15px;text-decoration:none">Verktøy ›</a></div>');

writeFileSync(join(www, 'brew.html'), t);
console.log('www/ bygget, versjon ' + version);
