import { genNode } from './terrainGen.js';
self.onmessage = (e) => {
  const m = e.data;
  const r = genNode(m.body, m.face, m.x0, m.y0, m.size);
  self.postMessage({ id: m.id, ...r }, [r.pos.buffer, r.nor.buffer, r.col.buffer, r.ext.buffer, r.duv.buffer]);
};
