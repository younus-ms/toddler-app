/* UI helpers: small DOM builder, toasts, error banner, download helper. */
(function (global) {
  'use strict';

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') node.className = v;
        else if (k === 'html') node.innerHTML = v;
        else if (k === 'text') node.textContent = v;
        else if (k === 'style' && typeof v === 'object') {
          Object.keys(v).forEach(function (p) { node.style[p] = v[p]; });
        } else if (k.slice(0, 2) === 'on' && typeof v === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else if (k === 'dataset' && typeof v === 'object') {
          Object.keys(v).forEach(function (d) { node.dataset[d] = v[d]; });
        } else {
          node.setAttribute(k, v === true ? '' : v);
        }
      });
    }
    (children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
    return node;
  }

  var toastTimer = null;
  function toast(message, ms) {
    var old = document.querySelector('.toast');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var t = el('div', { class: 'toast', text: message, role: 'status' });
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('show'); });
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.classList.remove('show');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 250);
    }, ms || 1900);
  }

  function showError(message) {
    var bar = document.getElementById('errbar');
    if (!bar) return;
    bar.hidden = false;
    bar.textContent = String(message).slice(0, 600);
  }

  /* Download a text file from the page itself. No network, no server. */
  function download(filename, text, mime) {
    try {
      var blob = new Blob([text], { type: (mime || 'text/plain') + ';charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = el('a', { href: url, download: filename });
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 400);
      return true;
    } catch (e) {
      showError('download failed: ' + e.message);
      return false;
    }
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function stamp(d) {
    var x = d ? new Date(d) : new Date();
    return x.getFullYear() + '-' + pad2(x.getMonth() + 1) + '-' + pad2(x.getDate()) +
      '_' + pad2(x.getHours()) + '-' + pad2(x.getMinutes());
  }

  function clock(d) {
    var x = new Date(d);
    return pad2(x.getHours()) + ':' + pad2(x.getMinutes()) + ':' + pad2(x.getSeconds());
  }

  function fmtDuration(ms) {
    var totalSec = Math.round((ms || 0) / 1000);
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    if (h > 0) return h + 'س ' + pad2(m) + 'د';
    if (m > 0) return m + 'د ' + pad2(s) + 'ث';
    return s + 'ث';
  }

  function fmtDurationEn(ms) {
    var totalSec = Math.round((ms || 0) / 1000);
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    if (h > 0) return h + 'h ' + pad2(m) + 'm';
    if (m > 0) return m + 'm ' + pad2(s) + 's';
    return s + 's';
  }

  function duration(ms) {
    return global.I18N.lang() === 'ar' ? fmtDuration(ms) : fmtDurationEn(ms);
  }

  function svgNode(name, opts) {
    var wrap = el('span', { class: 'art' });
    wrap.innerHTML = global.Art.svg(name, opts);
    return wrap;
  }

  global.UI = {
    el: el,
    clear: clear,
    toast: toast,
    showError: showError,
    download: download,
    stamp: stamp,
    clock: clock,
    duration: duration,
    svgNode: svgNode
  };
})(window);
