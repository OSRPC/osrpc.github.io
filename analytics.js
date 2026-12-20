/* OSRPC aggregate visitor analytics. Provider: https://www.goatcounter.com/ */
(function () {
  'use strict';
  var hosts = ['osrpc.org', 'www.osrpc.org', 'osrpc.github.io'];
  if (hosts.indexOf(window.location.hostname) === -1 ||
      window.navigator.globalPrivacyControl === true ||
      window.navigator.doNotTrack === '1' ||
      window.doNotTrack === '1' ||
      window.goatcounter) return;

  // Send only known public page paths, never query strings or fragments.
  var paths = ['/', '/index.html', '/credit.html', '/daily-02.html',
    '/debate.html', '/dialogue.html', '/integrity.html', '/network.html',
    '/participate.html', '/privacy.html', '/library.html', '/imaging.html'];
  var path = window.location.pathname;
  if (paths.indexOf(path) === -1) return;
  if (path === '/index.html') path = '/';

  var referrer = '';
  try {
    var source = new URL(document.referrer);
    if ((source.protocol === 'https:' || source.protocol === 'http:') &&
        hosts.indexOf(source.hostname) === -1) referrer = source.origin;
  } catch (ignore) { /* Empty or invalid referrer. */ }

  window.goatcounter = {
    no_events: true,
    path: path,
    title: document.title,
    referrer: referrer
  };
  var script = document.createElement('script');
  script.async = true;
  script.src = '/osrpc-goatcounter.js';
  script.referrerPolicy = 'no-referrer';
  script.setAttribute('data-goatcounter', 'https://osrpc.goatcounter.com/count');
  document.head.appendChild(script);
}());

