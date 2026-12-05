// No IP to edit here: the API host follows the address the page was opened with.
//   PC    -> http://localhost:4200         -> API at http://localhost:8000
//   Phone -> http://<PC_LAN_IP>:4200       -> API at http://<PC_LAN_IP>:8000
//   LAN   -> http://mypc.local:4200 (or any single-word host name) -> API at http://mypc.local:8000
//   Any other (public) host name           -> the production API below.
// Without a browser window (server-side rendering): development builds use
// http://localhost:8000, production builds use the production API.
// When you change network, set the new PC IP only in:
//   1. BackEnd/bichri/bichri/settings.py -> PC_LAN_IP
//   2. angular.json -> both "allowedHosts" lists

const PRODUCTION_API = 'https://bichriproject.pythonanywhere.com';

declare const ngDevMode: unknown; // set by the Angular build: falsy in production builds

/** localhost, IP addresses, *.local / *.localhost names and single-word names (no dot). */
function isLocalHost(host: string): boolean {
  return (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || // IPv4
    host.startsWith('[') || // IPv6, e.g. [::1]
    !host.includes('.') // e.g. "mypc"
  );
}

function apiUrl(): string {
  const host: string | undefined = globalThis.location?.hostname;
  if (!host) {
    const isDev = typeof ngDevMode !== 'undefined' && !!ngDevMode;
    return isDev ? 'http://localhost:8000' : PRODUCTION_API;
  }
  return isLocalHost(host) ? `http://${host}:8000` : PRODUCTION_API;
}

export const environment = {
  apiUrl: apiUrl(),
};
