export const shouldCountView = (slug) => {
  const key = `viewed_${slug}`;
  if (sessionStorage.getItem(key)) {
    return false;
  }
  sessionStorage.setItem(key, "true");
  return true;
};
