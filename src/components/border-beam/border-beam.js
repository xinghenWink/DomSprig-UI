/* DomSprig-UI · Border Beam
 * 为 .ds-border-beam 注入装饰层（aria-hidden）：
 * <span class="ds-border-beam-track"><span class="ds-border-beam-light"></span>…</span>
 * - 读取卡片圆角，让光束路径与边框贴合（ResizeObserver 触发时重新读取，兼容隐藏容器内初始化）
 * - 离开视口时暂停动画（data-paused），回到视口继续
 * 实例方法：refresh() 重新读取圆角与光束数；destroy()
 */
(() => {
  const { DomSprig } = window;

  DomSprig.define('border-beam', '.ds-border-beam', (el) => {
    let track = el.querySelector(':scope > .ds-border-beam-track');
    const own = !track;
    if (own) {
      track = DomSprig.h('span', { class: 'ds-border-beam-track', 'aria-hidden': 'true' });
      el.append(track);
    }

    const refresh = () => {
      const n = DomSprig.clamp(Math.round(Number(el.dataset.beams) || 1), 1, 4);
      const lights = track.querySelectorAll('.ds-border-beam-light');
      for (let i = lights.length; i < n; i++) track.append(DomSprig.h('span', { class: 'ds-border-beam-light' }));
      for (let i = n; i < lights.length; i++) lights[i].remove();
      track.querySelectorAll('.ds-border-beam-light').forEach((l, k) => l.style.setProperty('--_k', k));
      track.style.setProperty('--_n', n);
      // 圆角：getComputedStyle 在 display:none 时也能取到计算值
      const r = getComputedStyle(el).borderTopLeftRadius.split(' ')[0];
      if (r) track.style.setProperty('--_r', r);
    };
    refresh();

    const ro = 'ResizeObserver' in window ? new ResizeObserver(refresh) : null;
    ro && ro.observe(el);
    const stop = DomSprig.inView(el, (visible) => el.toggleAttribute('data-paused', !visible), { once: false, threshold: 0 });

    return {
      refresh,
      destroy() {
        stop();
        ro && ro.disconnect();
        el.removeAttribute('data-paused');
        if (own) track.remove();
      },
    };
  });
})();
