// Ρυθμίσεις του παιχνιδιού / Game settings
//
// Relay server (TURN) for networks where phones can't connect directly.
// 1. Make a free account at https://www.metered.ca/tools/openrelay/ (20 GB/month free, hard-capped, no card).
// 2. In the dashboard, copy the "TURN credentials" URL. It looks like:
//    https://YOURAPP.metered.live/api/v1/turn/credentials?apiKey=XXXXXXXX
// 3. Paste it between the quotes below, save, and upload this file again.
window.BLOFA_TURN_URL = "https://YOUR_APP.metered.live/api/v1/turn/credentials?apiKey=89ca1a38f01403b8acdaa2db6661b4dd777e";
