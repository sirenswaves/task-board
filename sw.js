const nameCache='task-board-v1'
const page=new URL('./index.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil(caches.open(nameCache).then(c=>c.add(page))))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.mode!=='navigate'||![page,self.registration.scope].includes(u.origin+u.pathname))return
 e.respondWith((async()=>{
 const c=await caches.open(nameCache)
 try{
 const r=await fetch(page,{cache:'no-cache'})
 if(r.ok){await c.put(page,r.clone());return r}
 }catch{}
 return await c.match(page)||Response.error()
 })())
})
