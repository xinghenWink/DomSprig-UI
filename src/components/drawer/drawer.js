/* DomSprig-UI · Drawer 抽屉
 * 与 Modal 共用同一套模态内核（DomSprig.modal._register）：焦点陷阱、滚动锁定、Esc / 遮罩关闭、嵌套、还焦、退场动画。
 * <div class="ds-drawer" id="d1" data-side="right" hidden aria-labelledby="d1-title"><div class="ds-drawer-panel">…</div></div>
 * 打开：[data-ds-drawer-open="#d1"] 或 DomSprig.drawer.open(el)；关闭：[data-ds-drawer-close] / .ds-drawer-close、Esc、遮罩
 * 事件：ds:open / ds:close（detail.reason）
 */
(() => {
  const { DomSprig } = window;
  DomSprig.drawer = DomSprig.modal._register('drawer');
})();
