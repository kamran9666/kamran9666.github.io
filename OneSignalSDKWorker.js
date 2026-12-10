self.addEventListener('push', function(event) {
  if (!event.data) return;
  try {
    const raw = event.data.json();
    const custom = raw.custom || {};
    const item = {
      id: custom.i || String(Date.now()),
      title: raw.title || 'টেক্সটাইল খবর',
      body: raw.alert || raw.body || '',
      url: custom.u || '',
      t: Date.now()
    };
    event.waitUntil(
      caches.open('th-push-box').then(async cache => {
        const res = await cache.match('/notifs.json');
        const list = res ? await res.json() : [];
        if (!list.some(x => x.id === item.id)) {
          list.unshift(item);
          await cache.put('/notifs.json', new Response(JSON.stringify(list.slice(0, 50)), {
            headers: { 'Content-Type': 'application/json' }
          }));
        }
      })
    );
  } catch (e) {}
});

importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

