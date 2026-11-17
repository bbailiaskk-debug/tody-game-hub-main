export default async function run(page, ui) {
  const res = await page.evaluate(() => {
    const els = [...document.querySelectorAll('*')];
    const candidates = els
      .filter((e) => {
        const s = getComputedStyle(e);
        if (s.display === 'none' || s.visibility === 'hidden') return false;
        if (s.opacity === '0') return false;
        const r = e.getBoundingClientRect();
        if (r.width < 100 || r.height < 50) return false;
        if (s.position !== 'fixed' && s.position !== 'absolute' && s.position !== 'sticky') return false;
        return true;
      })
      .map((e) => {
        const s = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        return {
          tag: e.tagName,
          class: String(e.className).slice(0, 200),
          id: e.id,
          text: (e.innerText || '').replace(/\s+/g,' ').slice(0, 80),
          position: s.position,
          z: s.zIndex,
          pointerEvents: s.pointerEvents,
          rect: {top: Math.round(r.top), left: Math.round(r.left), width: Math.round(r.width), height: Math.round(r.height)},
          bg: s.backgroundColor,
        };
      })
      .filter(x => x.z !== 'auto' || x.position === 'fixed');
    return candidates;
  });
  return res;
}
