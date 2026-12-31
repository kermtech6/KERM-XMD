//#ENJOY BRO😍
const fs = require("fs-extra");
if (fs.existsSync(".env"))
  require("dotenv").config({ path: __dirname + "/.env" });
global.audio = "";
global.video = "";
global.port = process.env.PORT;
global.appUrl = process.env.APP_URL || "";
global.email = process.env.OWNER_EMAIL || "";
global.location = "Douala, Cameroun";
global.allowJids = process.env.ALLOW_JID || "null";
global.blockJids = process.env.BLOCK_JID || "null";
global.tursoUrl = process.env.TURSO_DATABASE_URL || "";
global.tursoToken = process.env.TURSO_AUTH_TOKEN || "";
global.timezone = process.env.TZ || process.env.TIME_ZONE || "Africa/Douala";
global.github = process.env.GITHUB || "https://github.com/kermtech6/KERM-XMD";
global.gurl = process.env.GURL || "https://whatsapp.com/channel/0029VbCgEqc0bIdmRMLots12";
global.groupUrl = process.env.GROUP_URL || "https://chat.whatsapp.com/BUC9w7dkwqdDX06n3XSpaP";
global.channelUrl = process.env.CHANNEL_URL || "https://whatsapp.com/channel/0029VbCgEqc0bIdmRMLots12";
global.website = process.env.GURL || "https://whatsapp.com/channel/0029VbCgEqc0bIdmRMLots12";
global.THUMB_IMAGE = process.env.THUMB_IMAGE || process.env.IMAGE || "https://i.ibb.co/XZj5J5b1/Lord-Kerm.jpg";
global.devs = require("./lib/kerm-owner").numList(process.env.DEVS || "").join(",");
global.sudo = require("./lib/kerm-owner").numList(process.env.SUDO || "").join(",");
// OWNER_NUMBER: any format (+, spaces, dashes, commas, newlines,
// several numbers, with or without country code). A name parses to
// empty = only the bot number is creator, owner muted in private mode.
global.owner = require("./lib/kerm-owner").numList(process.env.OWNER_NUMBER || process.env.OWNER_NUMBERS || "").join(",");
global.style = process.env.STYLE || "3";
global.gdbye = process.env.GOODBYE || "true";
global.wlcm = process.env.WELCOME || "true";
global.warncount = process.env.WARN_COUNT || 3;
global.disablepm = String(process.env.DISABLE_PM || "false").toLowerCase();
global.disablegroup = String(process.env.DISABLE_GROUPS || "false").toLowerCase();
global.MsgsInLog = process.env.MSGS_IN_LOG || "false";
global.userImages = process.env.USER_IMAGES || ""; // empty = theme pack pictures win
global.waPresence = ["available","composing","recording","paused"].includes((process.env.WAPRESENCE || process.env.PRESENCE || "").trim().toLowerCase()) ? (process.env.WAPRESENCE || process.env.PRESENCE).trim().toLowerCase() : "available";
global.anticall = "false"; // off by default, .anticall command only
global.antidelete = process.env.ANTIDELETE || "true";
global.newsletterAutoReact = process.env.NEWSLETTER_AUTO_REACT || "true"; // on by default, false to turn off
global.delchat = process.env.DELCHAT || "pm";
global.antispam = process.env.ANTISPAM || "false";
global.imgbbKey = process.env.IMGBB_API_KEY || "";
global.kermApiKey = process.env.KERM_API_KEY || "";
global.anticallMsg = process.env.ANTICALL_MSG || "";
global.anticallValues = process.env.ANTICALL_VALUES || "all";
global.pmpermit = process.env.PMPERMIT || "false";
global.pmpermitValues = process.env.PMPERMIT_VALUES || "all";
global.readcmds = process.env.READ_COMMAND || "true";
global.readmessage = process.env.READ_MESSAGE || "false";
global.readmessagefrom = process.env.READ_MESSAGE_FROM || "";
global.read_status = process.env.AUTO_READ_STATUS || "true";
global.save_status = process.env.AUTO_SAVE_STATUS || "false";
global.save_status_from = process.env.SAVE_STATUS_FROM || "";
global.read_status_from = process.env.READ_STATUS_FROM || "";

global.api_smd = "https://api-smd-1.vercel.app";
global.scan = process.env.SESSION_URL || "https://xmd-session-id-production-a04ae0fd.up.railway.app";

global.SESSION_ID = process.env.SESSION_ID || "";
module.exports = {
  menu: process.env.MENU || "1",
  // Menu image, managed here (USER_IMAGES, comma-separated for rotation).
  // This is the image shown above .menu -- not a thumbnail.
  menuImage: process.env.USER_IMAGES || process.env.IMAGE || "",
  HANDLERS: String(process.env.PREFIX || ".").trim() || ".", // "null" = no prefix, if really chosen
  BRANCH: process.env.BRANCH || "main",
  VERSION: process.env.VERSION || "2.1.0",
  caption: process.env.CAPTION || "`BRAND PRODUCT OF ☞⌜ KG TECH⌝☜`",
  author: process.env.PACK_AUTHER || "KG TECH",
  packname: process.env.PACK_NAME || "𝐊𝐄𝐑𝐌 𝐗𝐌𝐃❤️",
  botname: process.env.BOT_NAME || "𝐊𝐄𝐑𝐌 𝐗𝐌𝐃",
  ownername: process.env.OWNER_NAME || "☞⌜Kg Tech⌝☜",
  errorChat: process.env.ERROR_CHAT || "",
  KOYEB_API: process.env.KOYEB_API || "false",
  REMOVE_BG_KEY: process.env.REMOVE_BG_KEY || "",
  IMGBB_API_KEY: process.env.IMGBB_API_KEY || "",
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || "",
  HEROKU_API_KEY: process.env.HEROKU_API_KEY || "",
  HEROKU_APP_NAME: process.env.HEROKU_APP_NAME || "",
  antilink_values: process.env.ANTILINK_VALUES || "all",
  HEROKU: process.env.HEROKU_APP_NAME && process.env.HEROKU_API_KEY,
  aitts_Voice_Id: process.env.AITTS_ID || "37",
  ELEVENLAB_API_KEY: process.env.ELEVENLAB_API_KEY || "",
  NEWSLETTER_AUTO_REACT: process.env.NEWSLETTER_AUTO_REACT || "true",
  WORKTYPE: (process.env.WORKTYPE || process.env.MODE || "public").toLowerCase(),
  LANG: (process.env.THEME || "KERM").toUpperCase(),
};
global.rank = "updated";
let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log(`Update'${__filename}'`);
  delete require.cache[file];
  const _cfg = require(file);
  // Reloading config resets global.sudo from the raw env SUDO: re-apply
  // persisted settings so a .delsudo removal is not resurrected.
  try { require("./lib/kerm-settings").apply(_cfg); } catch {}
});
