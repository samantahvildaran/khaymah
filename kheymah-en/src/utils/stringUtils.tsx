export function decodeURIComponentSafe(uriComponent: string): string {
  try {
    return decodeURIComponent(uriComponent);
  } catch (e) {
    console.error('Error decoding URI component:', uriComponent, e);
    return uriComponent;
  }
}