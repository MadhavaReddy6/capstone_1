const KEY = 'wishlist';

export function getWishlist() {
  return JSON.parse(localStorage.getItem(KEY) || '[]');
}

export function toggleWishlist(property) {
  const list = getWishlist();
  const exists = list.find((p) => p.id === property.id);
  let updated;
  if (exists) {
    updated = list.filter((p) => p.id !== property.id);
  } else {
    updated = [...list, property];
  }
  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}

export function isWishlisted(id) {
  return getWishlist().some((p) => p.id === id);
}