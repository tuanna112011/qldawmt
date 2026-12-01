/**
 * CẤU HÌNH WEBAPP – chỉ cần sửa file này khi triển khai.
 *
 * apiUrl: URL Web App lấy ở bước Deploy Apps Script, dạng
 *         https://script.google.com/macros/s/XXXXXXXXXXXX/exec
 *
 * Muốn quản lý nhiều dự án: thêm phần tử vào PROJECTS (mỗi dự án = 1 Google Sheet
 * + 1 Apps Script riêng). Màn hình đăng nhập sẽ hiện ô chọn dự án.
 */
window.APP_CONFIG = {
  PROJECTS: [
    {
      name: 'WinMart Thuỵ Khuê',
      apiUrl: 'https://script.google.com/macros/s/AKfycbz1jLkZGS6T87QMCR8TV2KuWDvU0-6t1ZA3RozCA5v50JVE6I7QFfRS38Gpz22Q7p2Yvg/exec'
    }
  ],
  SYNC_SECONDS: 20   // Chu kỳ kiểm tra thay đổi trên Google Sheet (giây)
};
