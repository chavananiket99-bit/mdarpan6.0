// Safe localStorage wrapper — falls back to an in-memory store if localStorage
// throws (e.g. restricted contexts). NOTE: this does NOT fix cross-page
// persistence when opened via file:// — each file:// document is its own
// isolated storage origin in Chrome, so login -> dashboard navigation will
// still lose state unless the site is served over http:// (see serve-static.cjs).
window.MDarpanStorage = (function () {
  var mem = {};
  var available = true;
  try {
    var testKey = '__mdarpan_storage_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
  } catch (e) {
    available = false;
  }

  function get(key) {
    if (available) {
      try {
        return window.localStorage.getItem(key);
      } catch (e) {
        available = false;
      }
    }
    return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : null;
  }

  function set(key, value) {
    if (available) {
      try {
        window.localStorage.setItem(key, value);
        return;
      } catch (e) {
        available = false;
      }
    }
    mem[key] = value;
  }

  function remove(key) {
    if (available) {
      try {
        window.localStorage.removeItem(key);
        return;
      } catch (e) {
        available = false;
      }
    }
    delete mem[key];
  }

  return { get: get, set: set, remove: remove };
})();
