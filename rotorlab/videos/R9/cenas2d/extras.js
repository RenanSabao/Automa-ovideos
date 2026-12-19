const nrm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function cueW(p, n = 1) { let k = 0; for (const w of PALAVRAS) if (nrm(w.w) === p && ++k === n) return w.i; throw new Error("palavra: " + p + " " + n); }
