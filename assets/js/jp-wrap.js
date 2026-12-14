// カタカナ語・英数字の語(カード名など)の途中で改行されないようにする。
// 「・」「＋」の後ろでは改行できるように、語ごとに区切って囲む。
(function () {
  var WORD = /[一-龠々]{0,2}[ァ-ヶーｦ-ﾟA-Za-z0-9.]{2,}/g;
  var SKIP = { SCRIPT: 1, STYLE: 1, CODE: 1, PRE: 1 };
  function wrap(node, maxLen) {
    var text = node.nodeValue;
    if (!WORD.test(text)) return;
    WORD.lastIndex = 0;
    var frag = document.createDocumentFragment(), last = 0, m;
    while ((m = WORD.exec(text))) {
      if (m[0].length > maxLen) continue;
      frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var span = document.createElement('span');
      span.className = 'nw';
      span.textContent = m[0];
      frag.appendChild(span);
      last = m.index + m[0].length;
    }
    frag.appendChild(document.createTextNode(text.slice(last)));
    node.parentNode.replaceChild(frag, node);
  }
  function walk(el, maxLen) {
    var kids = Array.prototype.slice.call(el.childNodes);
    kids.forEach(function (k) {
      if (k.nodeType === 3) wrap(k, maxLen);
      else if (k.nodeType === 1 && !SKIP[k.tagName] && !k.classList.contains('nw')) {
        walk(k, k.closest('.card-grid') ? 7 : 16);
      }
    });
  }
  var root = document.querySelector('.content');
  if (root) walk(root, 16);
})();
