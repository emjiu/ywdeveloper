/**
 * genKey.js —— 一次性密钥生成脚本（开发者本机运行，绝不上传）
 *
 * 运行： node genKey.js
 * 产出： public.pem  /  private.pem
 *
 * - public.pem  ：SPKI 格式「BEGIN PUBLIC KEY」，内容写死进 index.html 的 PUBLIC_KEY
 * - private.pem ：PKCS#1 格式「BEGIN RSA PRIVATE KEY」，只粘贴进 signer.html 的私钥输入框
 * - 算法：RSA 2048 位，公钥指数 65537；签名/验签统一 RSA-SHA256（PKCS#1 v1.5）
 */
const fs = require('fs');
const path = require('path');
const { generateKeyPairSync } = require('crypto');

const OUT_DIR = __dirname;

const { publicKey, privateKey } = generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicExponent: 0x10001,
  publicKeyEncoding: { type: 'spki',  format: 'pem' },
  privateKeyEncoding: { type: 'pkcs1', format: 'pem' } // jsencrypt 原生支持的私钥格式
});

const pubPath = path.join(OUT_DIR, 'public.pem');
const prvPath = path.join(OUT_DIR, 'private.pem');
fs.writeFileSync(pubPath, publicKey, 'utf8');
fs.writeFileSync(prvPath, privateKey, 'utf8');

console.log('密钥对已生成（RSA 2048 / RSA-SHA256）\n');
console.log('→ ' + pubPath);
console.log('→ ' + prvPath + '\n');
console.log('【第 1 步】把 public.pem 全文替换到 index.html 里的 PUBLIC_KEY 常量：\n');
console.log(publicKey);
console.log('【第 2 步】把 private.pem 全文粘贴进 signer.html 的私钥输入框（仅你本机可见）。');
console.log('【注意】private.pem / signer.html / genKey.js 绝不放进网站上传包。\n');
