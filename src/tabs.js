/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const list = Array.isArray(tasks) ? tasks : [];
  const totalCount = list.length;
  const doneCount = list.filter(t => t && t.done === true).length;
  const activeCount = totalCount - doneCount;

  const mode = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const selected = mode === 'active' || mode === 'done' ? mode : 'all';

  const allLabel = `Tất cả (${totalCount})`;
  const activeLabel = `Đang làm (${activeCount})`;
  const doneLabel = `Đã xong (${doneCount})`;

  const fmtAll = selected === 'all' ? `[${allLabel}]` : allLabel;
  const fmtActive = selected === 'active' ? `[${activeLabel}]` : activeLabel;
  const fmtDone = selected === 'done' ? `[${doneLabel}]` : doneLabel;

  return `${fmtAll} · ${fmtActive} · ${fmtDone}`;
}
module.exports = { renderTabs };