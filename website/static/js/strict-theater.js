/**
 * Games on the main page: the list and the games themselves come from deltaengine.net, nothing is kept here.
 * A game opens in an iframe over the page, the ones that need their own page open there in a new tab.
 */
(function () {
  'use strict';

  const site = 'https://deltaengine.net';
  // Starfall Defense keeps the progress of a player on deltaengine.net (an iframe has its own, empty one) and leaves
  // its page for the ad after EXIT, which stores refuse inside an iframe.
  const ownPage = ['TorinsDefense', 'StarfallDefense'];
  let theater = null;

  function framedGame(link) {
    const [, game] = link.startsWith(site + '/games/') && link.match(/\/games\/(\w+)\/\w+\.html/) || [];
    return game && !ownPage.includes(game);
  }

  function open(link, title, opener) {
    theater = document.createElement('div');
    theater.className = 'strictTheaterModal';
    theater.setAttribute('role', 'dialog');
    theater.setAttribute('aria-modal', 'true');
    theater.setAttribute('aria-label', title);
    theater.innerHTML = '<div class="stm-window"><div class="stm-header"><h2 class="stm-title"></h2>' +
      '<a target="_blank" rel="noopener">Open on deltaengine.net</a>' +
      '<button type="button" class="stm-close" title="Close the game">✕</button></div></div>';
    theater.querySelector('.stm-title').textContent = title;
    theater.querySelector('a').href = link;
    theater.querySelector('a').addEventListener('click', () => history.back());
    theater.querySelector('.stm-close').addEventListener('click', () => history.back());
    theater.opener = opener;
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.allow = 'autoplay; fullscreen; gamepad';
    frame.src = link;
    // The first load is the game, a second one means that the game left its page
    let loads = 0;
    frame.addEventListener('load', () => ++loads > 1 ? leave() : frame.focus());
    theater.querySelector('.stm-window').appendChild(frame);
    // The back button of a phone closes the game, not the page
    history.pushState({ game: title }, '');
    document.body.appendChild(theater);
    document.body.style.overflow = 'hidden';
    frame.focus();
  }

  function close() {
    if (!theater) return;
    const opener = theater.opener;
    theater.remove();
    theater = null;
    document.body.style.overflow = '';
    opener.focus({ preventScroll: true });
  }

  function leave() {
    close();
    history.back();
  }

  function clicked(event) {
    const media = event.target.closest('.strictCardMedia');
    const play = media ? media.parentElement.querySelector('a.strictPlayBtn') : event.target.closest('a.strictPlayBtn');
    if (!play || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (framedGame(play.href)) {
      event.preventDefault();
      open(play.href, play.closest('[id^="game-"]').querySelector('h3, h4').textContent, play);
    } else if (media) {
      play.click();
    }
  }

  function start() {
    const slot = document.getElementById('strictGames');
    if (!slot) return;
    let moved = false;
    ['wheel', 'touchmove', 'keydown', 'mousedown'].forEach(name =>
      window.addEventListener(name, () => { moved = true; }, { once: true, passive: true }));
    window.addEventListener('popstate', close);
    slot.addEventListener('click', clicked);
    fetch(site + '/games')
      .then(answer => answer.ok ? answer.text() : Promise.reject(answer.status))
      .then(html => {
        slot.innerHTML = html;
        // The list pushes everything below it down, so go to the place of an address like /#performance again
        const target = location.hash && document.getElementById(location.hash.slice(1));
        if (target && !moved) target.scrollIntoView();
      })
      .catch(() => { slot.innerHTML = '<p>The games are at <a href="' + site + '/#current">deltaengine.net</a>.</p>'; });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
