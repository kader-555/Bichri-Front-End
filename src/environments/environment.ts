// No IP to edit here: the API host follows the address the page was opened with.
//   PC   -> http://localhost:4200     -> API at http://localhost:8000
//   Phone-> http://<PC_LAN_IP>:4200   -> API at http://<PC_LAN_IP>:8000
// When you change network, set the new PC IP only in:
//   1. BackEnd/bichri/bichri/settings.py -> PC_LAN_IP
//   2. angular.json -> both "allowedHosts" lists
const host = globalThis.location?.hostname ?? '127.0.0.1';

const isLocal = host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host);

export const environment = {
  apiUrl: isLocal ? `http://${host}:8000` : 'https://bichriproject.pythonanywhere.com',
};
