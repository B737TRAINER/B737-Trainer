// b737-trainer-v43 (moved): retires the old cached app and sends open windows to the new login-protected address
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('message',function(e){ if(e.data==='skip') self.skipWaiting(); });
self.addEventListener('fetch',function(e){ if(e.request.mode==='navigate') e.respondWith(fetch(e.request,{cache:'reload'})); });
self.addEventListener('activate',function(e){
  e.waitUntil((async function(){
    var k=await caches.keys(); await Promise.all(k.map(function(n){return caches.delete(n);}));
    await self.registration.unregister();
    var cs=await self.clients.matchAll({type:'window'});
    cs.forEach(function(c){ try{ c.navigate(c.url); }catch(_){} });
  })());
});
