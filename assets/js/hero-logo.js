// Home page easter egg. The first visit shows the main logo. Each time someone
// comes back to the home page it swaps for another one, going through all of them
// in a random order before any repeats. Refreshing the page doesn't swap it.
(function () {
  var all = [].slice.call(document.querySelectorAll('.hero-logo'));
  var extras = all.map(function (el) { return el.dataset.logo; }).slice(1);
  var key = 'little-layers-logo', state = null;

  function load() { try { return JSON.parse(sessionStorage.getItem(key)) || state; } catch (e) { return state; } }
  function save() { try { sessionStorage.setItem(key, JSON.stringify(state)); } catch (e) {} }
  function show() {
    if (!all.some(function (el) { return el.dataset.logo === state.now; })) state.now = all[0].dataset.logo;
    all.forEach(function (el) { el.hidden = el.dataset.logo !== state.now; });
    save();
  }
  function next() {
    state = load();
    if (!state.left.length) {
      var pool = extras.slice();
      while (pool.length) state.left.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      if (state.left[0] === state.now) state.left.push(state.left.shift());
    }
    state.now = state.left.shift();
    show();
  }

  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  state = load();
  if (!state) { state = { now: all[0].dataset.logo, left: [] }; show(); }
  else if (nav && nav.type === 'reload') show();
  else next();
  // Back button: the browser can bring the page back without running it again.
  addEventListener('pageshow', function (e) { if (e.persisted) next(); });
})();
