// KernelShark uses threads, which browsers only allow on pages served with the
// two headers below. GitHub Pages can't set headers, so this service worker
// adds them. It only handles files under this directory.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope))
    return;

  event.respondWith(fetch(request).then(response => {
    if (response.status === 0)
      return response;
    const headers = new Headers(response.headers);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    const noBody = [204, 205, 304].includes(response.status);
    return new Response(noBody ? null : response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }));
});
