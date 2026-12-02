/* DomSprig-UI · Shimmer Button
 * .ds-shimmer 与 [data-glow] 是纯 CSS；本文件只为 [data-shine] 注入装饰光层：
 * <span class="ds-shine" aria-hidden="true"></span>（放在元素末尾，不参与布局，不影响读屏）
 */
(() => {
  const { DomSprig } = window;

  DomSprig.define('shine', '[data-shine]', (el) => {
    let layer = el.querySelector(':scope > .ds-shine');
    const own = !layer;
    if (own) {
      layer = DomSprig.h('span', { class: 'ds-shine', 'aria-hidden': 'true' });
      el.append(layer);
    }
    return { destroy: () => own && layer.remove() };
  });
})();
