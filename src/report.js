function formatLocalDate(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidDate(now) {
  return now instanceof Date && !Number.isNaN(now.getTime());
}

function isValidDueString(due) {
  return typeof due === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(due.trim());
}

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!isValidDate(now)) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = formatLocalDate(now);
  const counts = {};
  const list = Array.isArray(tasks) ? tasks : [];

  for (const task of list) {
    if (!task || task.done === true) continue;
    if (!isValidDueString(task.due)) continue;
    const dueStr = task.due.trim();
    if (dueStr >= today) continue;

    const rawAssignee = task.assignee;
    const assignee =
        typeof rawAssignee === 'string' && rawAssignee.trim().length > 0
            ? rawAssignee.trim()
            : 'Chưa giao';

    counts[assignee] = (counts[assignee] || 0) + 1;
  }

  return counts;
}

module.exports = { countOverdueByAssignee };