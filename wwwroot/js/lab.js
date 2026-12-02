// PathForge Virtual Lab — live preview + submit wiring.
// External file so no server-side templating can break it.
(function () {
  var htmlEl = document.getElementById('lab-html');
  var cssEl  = document.getElementById('lab-css');
  var jsEl   = document.getElementById('lab-js');
  var frame  = document.getElementById('lab-frame');

  if (!htmlEl || !frame) { return; }

  // Assemble the script tags from fragments so a literal closing tag
  // never appears in any served source.
  var OPEN  = '<' + 'script>';
  var CLOSE = '<' + '/' + 'script>';

  function buildDoc() {
    var userJs   = (jsEl   && jsEl.value)   ? jsEl.value   : '';
    var userCss  = (cssEl  && cssEl.value)  ? cssEl.value  : '';
    var userHtml = (htmlEl && htmlEl.value) ? htmlEl.value : '';

    // Only inject a <script> when the student actually wrote JS, so an empty
    // or broken script never stops the HTML + CSS from rendering.
    var jsBlock = '';
    if (userJs.trim().length > 0) {
      jsBlock = OPEN + 'try{' + userJs + '}catch(err){' +
                'var p=document.createElement("pre");' +
                'p.style.color="#d8000f";p.textContent=String(err);' +
                'document.body.appendChild(p);}' + CLOSE;
    }

    return '<!DOCTYPE html><html><head><meta charset="utf-8">' +
           '<style>' + userCss + '</style></head><body>' +
           userHtml +
           jsBlock +
           '</body></html>';
  }

  function render() {
    frame.srcdoc = buildDoc();
  }

  var timer;
  function schedule() { clearTimeout(timer); timer = setTimeout(render, 250); }

  [htmlEl, cssEl, jsEl].forEach(function (el) {
    if (el) {
      el.addEventListener('input', schedule);
      el.addEventListener('keyup', schedule);
    }
  });

  var runBtn = document.getElementById('lab-run');
  if (runBtn) { runBtn.addEventListener('click', render); }

  var saveForm = document.getElementById('lab-save-form');
  if (saveForm) {
    saveForm.addEventListener('submit', function () {
      document.getElementById('save-html').value = htmlEl.value;
      document.getElementById('save-css').value  = cssEl.value;
      document.getElementById('save-js').value   = jsEl.value;
    });
  }

  render();
})();
