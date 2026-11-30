// Years counter: any element with data-years-since="YYYY" shows how many years
// have passed since that year, e.g. "11+" in 2026 for 2015. The number written
// in the HTML stays as the fallback for crawlers and if this script doesn't run.
(function () {
  var now = new Date().getFullYear();
  var els = document.querySelectorAll('[data-years-since]');
  for (var i = 0; i < els.length; i++) {
    var since = parseInt(els[i].getAttribute('data-years-since'), 10);
    if (since > 0 && since <= now) els[i].textContent = (now - since) + '+';
  }
})();
