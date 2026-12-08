# CV ứng tuyển — Lê Thiên Vũ

- Nội dung và bố cục chỉnh sửa: `LeThienVu_CV_VI.html`.
- PDF đang được nút **Tải CV** của portfolio sử dụng: `../public/LeThienVu_CV.pdf`.
- Tạo lại PDF (Chrome cài sẵn, không thêm dependency): `node resume/build-cv.mjs`.
- Trên hệ điều hành khác, đặt `CHROME_BIN` tới executable Chrome/Chromium.
- HTML dùng các token màu của `src/styles/tokens.css`; kích thước trang, lề và cỡ chữ được định nghĩa riêng cho bản in A4.

## Biên tập ngày 08/12/2026 — ghi chú nội bộ, không thuộc nội dung CV

Nguồn ưu tiên: nội dung hiện tại trong `src/i18n/vi.js`, `projectCardCopy.js`, `publicCaseStudies.js`, `projectEvidence.js` và các case study HTML. PDF cũ chỉ dùng bổ sung thông tin liên hệ, chuyển đổi dữ liệu và troubleshooting khi không mâu thuẫn với source mới.

- Cập nhật ASOFT 06/2026–10/2026; tách giai đoạn khảo sát/giải pháp khỏi việc nhận đã go-live toàn bộ dự án ERP.
- Dùng các mốc công việc và học vấn của source portfolio hiện tại thay cho các mốc khác trong PDF cũ. Source hiện tại ghi học vấn 06/2019–11/2024; không tự bổ sung bằng cấp, GPA hay trình độ ngoại ngữ.
- Kinh nghiệm từ 06/2023 đến 10/2026 được diễn đạt là “hơn 3 năm”, không làm tròn thành 4 năm.
- 14.000+ là tổng quy mô hệ thống triển khai; khoảng 2.000 là quy mô triển khai giao diện Mobile mới. Không gộp hoặc cộng hai con số.
- 6 thành viên là quy mô nhóm Vào Ca, không tuyên bố tự xây toàn bộ sản phẩm.
- Phân biệt JavaScript thuần của Paradise HR với React của portfolio cá nhân.
- Không dùng benchmark -40%, 60 FPS, mức tăng AI 200%, tỷ lệ ổn định/giữ chân khách hàng hay các tỷ lệ thành công để làm điểm nhấn: source chi tiết chưa có phép đo tương ứng và một số dữ kiện cũ có phạm vi rộng hơn đóng góp đã mô tả.
- UI framework/Website Paradise HR được mô tả là phát triển, không nhận đã triển khai production.
- Không sửa ba PDF legacy trong `src/assets/`: chúng không phải đích tải CV hiện tại. Không đổi giao diện hoặc logic website.

CV tổng quát định vị Software Engineer / ERP Implementation Specialist. Khi có JD cụ thể, điều chỉnh tiêu đề, thứ tự năng lực và lựa chọn dự án; không thêm kỹ năng hay thành tích chỉ để khớp từ khóa.
