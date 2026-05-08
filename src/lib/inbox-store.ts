let _unreadCount = 6; // default demo count
const _listeners = new Set<() => void>();

// Persist per-conversation unread counts across page navigations
const _readConversations = new Set<string>();

export function getUnreadCount() {
  return _unreadCount;
}

export function setUnreadCount(count: number) {
  _unreadCount = count;
  _listeners.forEach(fn => fn());
}

export function subscribeUnreadCount(fn: () => void) {
  _listeners.add(fn);
  return () => { _listeners.delete(fn); };
}

export function markConversationRead(id: string) {
  _readConversations.add(id);
}

export function isConversationRead(id: string) {
  return _readConversations.has(id);
}
