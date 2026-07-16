// 注入 Web Crypto API，供 langsmith 内部使用
const { webcrypto } = require("crypto");
globalThis.crypto = webcrypto;
