import { b64, b64u, unb64, enc, rbytes } from './f.js';
const S = crypto.subtle; const A = { ed: { name: 'Ed25519' }, p256: { name: 'ECDSA', namedCurve: 'P-256' }, p384: { name: 'ECDSA', namedCurve: 'P-384' }, ...Object.fromEntries([2, 3, 4].map((n) => ['rsa' + n, { name: 'RSASSA-PKCS1-v1_5', modulusLength: n * 1024, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }])) };
const pem = (l, b) => `-----BEGIN ${l}-----\n${b64(new Uint8Array(b)).replace(/.{64}(?=.)/g, '$&\n')}\n-----END ${l}-----\n`;
const cat = (...a) => { const r = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { r.set(x, i); i += x.length; } return r; };
const u32 = (n) => Uint8Array.of(n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255); const str = (b) => { if (typeof b === 'string') b = enc(b); return cat(u32(b.length), b); };
const mp = (b) => { let i = 0; while (i < b.length - 1 && !b[i]) i++; b = b.subarray(i); return str(b[0] & 128 ? cat(Uint8Array.of(0), b) : b); };
async function ssh(a, j, comment) {
  const d = (k) => unb64(j[k]); let type, pub, priv;
  if (a === 'ed') { type = 'ssh-ed25519'; pub = cat(str(type), str(d('x'))); priv = cat(str(type), str(d('x')), str(cat(d('d'), d('x')))); } else if (a[0] === 'p') { const c = a === 'p256' ? 'nistp256' : 'nistp384'; type = 'ecdsa-sha2-' + c; const q = cat(Uint8Array.of(4), d('x'), d('y')); pub = cat(str(type), str(c), str(q)); priv = cat(str(type), str(c), str(q), mp(d('d'))); } else { type = 'ssh-rsa'; pub = cat(str(type), mp(d('e')), mp(d('n'))); priv = cat(str(type), mp(d('n')), mp(d('e')), mp(d('d')), mp(d('qi')), mp(d('p')), mp(d('q'))); }
  const ck = rbytes(4); let body = cat(ck, ck, priv, str(comment)); const pad = (8 - (body.length % 8)) % 8; body = cat(body, Uint8Array.from({ length: pad }, (_, i) => i + 1));
  const f = cat(enc('openssh-key-v1\0'), str('none'), str('none'), u32(0), u32(1), str(pub), str(body));
  const fp = b64(new Uint8Array(await S.digest('SHA-256', pub))).replace(/=+$/, '');
  return { pub: `${type} ${b64(pub)}${comment ? ' ' + comment : ''}`, priv: `-----BEGIN OPENSSH PRIVATE KEY-----\n${b64(f).replace(/.{70}(?=.)/g, '$&\n')}\n-----END OPENSSH PRIVATE KEY-----\n`, fp: 'SHA256:' + fp };
}
const gen = async (a) => { try { return await S.generateKey(A[a], true, ['sign', 'verify']); } catch (e) { throw new Error(a === 'ed' ? 'This browser cannot make Ed25519 keys yet. Update it or choose another type.' : e.message); } };
export async function pair(a, comment = '', mode) {
  const k = await gen(a), j = await S.exportKey('jwk', k.privateKey); const o = await ssh(a, j, comment.trim().replace(/\s+/g, ' ')); const list = [];
  if (mode !== 'pem') { const n = 'id_' + (a === 'ed' ? 'ed25519' : a[0] === 'p' ? 'ecdsa' : 'rsa'); list.push(['Public key (OpenSSH)', o.pub, n + '.pub'], ['Private key (OpenSSH)', o.priv, n], ['Fingerprint', o.fp]); }
  if (mode !== 'ssh') { list.push(['Public key (PEM)', pem('PUBLIC KEY', await S.exportKey('spki', k.publicKey)), 'public.pem'], ['Private key (PEM, PKCS#8)', pem('PRIVATE KEY', await S.exportKey('pkcs8', k.privateKey)), 'private.pem']); if (!mode) { const { key_ops, ext, ...x } = j; const { d, p, q, dp, dq, qi, ...y } = x; list.push(['Public key (JWK)', JSON.stringify(y, null, 2), 'public.jwk.json'], ['Private key (JWK)', JSON.stringify(x, null, 2), 'private.jwk.json']); } }
  return { list };
}
export async function signJwt(alg, data, key) {
  const h = 'SHA-' + (alg.slice(2) || ''); const p = alg[0] === 'E' && alg !== 'EdDSA' ? { name: 'ECDSA', namedCurve: alg === 'ES256' ? 'P-256' : 'P-384' } : alg === 'EdDSA' ? { name: 'Ed25519' } : { name: alg[0] === 'P' ? 'RSA-PSS' : 'RSASSA-PKCS1-v1_5', hash: h }; const sp = p.name === 'ECDSA' ? { name: 'ECDSA', hash: h } : p.name === 'RSA-PSS' ? { name: 'RSA-PSS', saltLength: 32 } : p.name; const list = []; let k;
  if (key.trim()) { if (/BEGIN (RSA|EC) PRIVATE/.test(key)) throw new Error('This is an older PKCS#1 or SEC1 key. Convert it first: openssl pkcs8 -topk8 -nocrypt -in key.pem'); try { k = await S.importKey('pkcs8', unb64(key.replace(/-----[^-]+-----/g, '')), p, false, ['sign']); } catch { throw new Error(`That private key does not work with ${alg}. It must be an unencrypted PKCS#8 PEM.`); } } else { const g = await S.generateKey(/RSA/.test(p.name) ? { ...p, modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) } : p, true, ['sign', 'verify']); k = g.privateKey; list.push(['Public key', pem('PUBLIC KEY', await S.exportKey('spki', g.publicKey)), 'public.pem'], ['Private key', pem('PRIVATE KEY', await S.exportKey('pkcs8', k)), 'private.pem']); }
  return { list: [['Token', data + '.' + b64u(new Uint8Array(await S.sign(sp, k, enc(data))))], ...list] };
}
