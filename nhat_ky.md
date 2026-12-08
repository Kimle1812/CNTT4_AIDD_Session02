# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|-----------------------|---|---|---|---|---|
| 1 | A | `<first commit>`      | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; 3 test phần A và 4 test cũ qua; thử `' Done '` ra T3 và `filterByStatus(tasks)` trả mảng mới 6 việc |
| 2 | B | `<Phan_A>`            | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm `countOverdueByAssignee` trong `src/report.js`; 2 test phần B qua; kiểm tra mốc giờ địa phương và `now` không hợp lệ ném lỗi `Thời điểm không hợp lệ` |
| 3 | C | `<Phan_B>`            | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm `renameTask` trong `src/tasks.js`; 3 test phần C qua; thử tiêu đề toàn khoảng trắng, dài > 60 ký tự và mã không tồn tại đều ném đúng lỗi và giữ nguyên mảng gốc |
| - | D | `<Phan_C>`            | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết `renderTabs` trong `src/tabs.js` theo quy ước AI-0; đủ 14/14 test qua; kiểm tra `renderTabs(tasks, 'ACTIVE')` ra `Tất cả (6) · [Đang làm (5)] · Đã xong (1)` |

## Yêu cầu đã gửi

### Lượt 1
Chỉ sửa hàm `filterByStatus(tasks, status)` trong `src/filters.js`. Giữ nguyên `todayLocal`, `overdue` và `module.exports`. Không sửa bất kỳ tệp nào khác, không cài gói npm, không làm thay đổi mảng `tasks` hoặc các phần tử bên trong. Quy ước: một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (`false`, thiếu trường `done`, `'false'`, `1`, v.v.) là chưa xong. Chuẩn hóa `status`: nếu là chuỗi thì `.trim().toLowerCase()`; `'all'` trả về bản sao mảng mới giữ nguyên thứ tự; `'active'` trả về bản sao mảng mới chứa các việc chưa xong giữ nguyên thứ tự; `'done'` trả về bản sao mảng mới chứa các việc đã xong giữ nguyên thứ tự. Mọi giá trị khác (không truyền, `null`, số, chuỗi lạ, v.v.) coi như `'all'`, trả về mảng mới và không báo lỗi.

### Lượt 2
Chỉ sửa hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js`. Không sửa tệp nào khác, không cài gói npm, không làm thay đổi mảng `tasks` hoặc các phần tử bên trong. Nếu `now` không phải một `Date` hợp lệ (`!(now instanceof Date) || Number.isNaN(now.getTime())`), ném `new Error('Thời điểm không hợp lệ')`. Lấy ngày hiện tại theo giờ máy của `now` dạng `YYYY-MM-DD` (dùng `getFullYear()`, `getMonth() + 1`, `getDate()`). Việc quá hạn khi chưa xong (`task.done !== true`) và có hạn (`task.due` dạng `YYYY-MM-DD`) trước ngày của `now` theo giờ máy; đúng ngày hôm nay chưa quá hạn; hạn trống (`null`, `''`, thiếu trường `due`) không tính. Tên người phụ trách bỏ khoảng trắng hai đầu; trống hoặc không có (`null`, `''`, thiếu trường `assignee`, chỉ toàn khoảng trắng) thì ghi là `'Chưa giao'`. Trả về đối tượng đếm số việc quá hạn theo người phụ trách, chỉ giữ người có ít nhất 1 việc quá hạn, không có ai thì trả `{}`.

### Lượt 3
Chỉ sửa hàm `renameTask(list, id, newTitle)` trong `src/tasks.js`, giữ nguyên mảng `tasks`, `markDone` và các export hiện có. Không sửa tệp nào khác, không cài gói npm, không làm thay đổi danh sách `list` hoặc các phần tử bên trong. Kiểm tra theo thứ tự: nếu `newTitle` không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng hai đầu, ném `new Error('Tiêu đề phải là chuỗi khác rỗng')`; nếu dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu, ném `new Error('Tiêu đề tối đa 60 ký tự')`; nếu không có việc nào có mã `id`, ném `new Error(\`Không có việc \${id}\`)`. Trả về mảng mới trong đó việc có mã `id` có `title` đã `.trim()`, các trường khác của việc đó và các việc khác giữ nguyên.
```