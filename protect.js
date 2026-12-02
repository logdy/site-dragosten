/* Rebuilds the e-mail link in the browser, so the address is not written in the page source
   (simple spam bots that scan the HTML do not find it). */
(function () {
  'use strict';
  var links = document.querySelectorAll('a[data-u][data-h]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i], addr = a.getAttribute('data-u') + '@' + a.getAttribute('data-h');
    a.setAttribute('href', 'mailto:' + addr);
    a.textContent = addr;
  }
})();
