const NOTIFICATION_TAG = 'contact-form';

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = {};
  }

  const title = data.title || 'New contact form submission';
  const options = {
    body: data.body || 'A new contact message was received.',
    icon: data.icon || '/favicon.ico',
    badge: data.badge || '/favicon.ico',
    tag: data.tag || NOTIFICATION_TAG,
    requireInteraction: data.requireInteraction !== undefined ? data.requireInteraction : false,
    data: data.data || {},
    actions: [
      { action: 'open', title: 'View portfolio' },
      { action: 'close', title: 'Close' },
    ],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'close') {
    return;
  }

  const promiseChain = clients
    .matchAll({ type: 'window', includeUncontrolled: true })
    .then((windowClients) => {
      for (const client of windowClients) {
        if (client.url === self.location.origin && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(self.location.origin);
      }
      return null;
    });

  event.waitUntil(promiseChain);
});
