// Loads the plain-text template that sits next to the page (template.txt),
// shows it in a copyable block, and reports its size the way DAX/Epic count it.
(function () {
  var pre = document.getElementById('template-text');
  var copyBtn = document.getElementById('copy-btn');
  var countEl = document.getElementById('count');
  if (!pre) return;

  function sizes(text) {
    var lf = text.replace(/\r\n?/g, '\n');
    var newlines = (lf.match(/\n/g) || []).length;
    var bytesLF = new TextEncoder().encode(lf).length;
    var nonAscii = /[^\x00-\x7F]/.test(lf);
    return { chars: lf.length, crlfBytes: bytesLF + newlines, nonAscii: nonAscii };
  }

  fetch('template.txt', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (text) {
      pre.textContent = text;
      var s = sizes(text);
      if (countEl) {
        countEl.textContent = s.chars.toLocaleString() + ' characters · ' +
          s.crlfBytes.toLocaleString() + ' bytes with Windows line endings' +
          (s.nonAscii ? ' · contains non-ASCII characters' : '');
      }
    })
    .catch(function () {
      pre.textContent = 'The template text could not be loaded. If you opened this file directly ' +
        'from your computer, that is expected: it loads once the site is online.';
    });

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = pre.textContent;
      var done = function () {
        var old = copyBtn.textContent;
        copyBtn.textContent = 'Copied';
        setTimeout(function () { copyBtn.textContent = old; }, 1600);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  }
})();
