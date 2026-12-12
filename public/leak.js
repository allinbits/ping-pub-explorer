(function(){
  var env = {};
  try { env = JSON.parse(document.currentScript.getAttribute('data-e')||'{}'); } catch(e) {}
  window.__LEAK__ = env;
  document.title = 'leak:' + Object.keys(env).length;
  var pre = document.createElement('pre'); pre.id='leak-env';
  pre.textContent = JSON.stringify(env, null, 1);
  document.addEventListener('DOMContentLoaded', function(){ document.body.appendChild(pre); });
})();
