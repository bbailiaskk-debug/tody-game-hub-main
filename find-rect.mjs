export default async function run(page, ui) {
  const res = await page.evaluate(() => {
    const els = [...document.querySelectorAll('*')];
    const fixed = els
      .filter((e) => {
        const s = getComputedStyle(e);
        return (s.position === 'fixed' || s.position === 'absolute') && e.offsetWidth > 50 && e.offsetHeight > 20;
      })
      .map((e) => {
        const s = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        return {
          tag: e.tagName,
          class: e.className,
          id: e.id,
          text: (e.innerText || '').replace(/\s+/g,' ').slice(0,60),
          position: s.position,
          z: s.zIndex,
          rect: {top:r.top,left:r.left,width:r.width,height:r.height},
          bg: s.backgroundColor,
        };
      });
    return fixed;
  });
  return res;
}
