# Hướng dẫn chấm cạnh (edge precision) — VCKG

Phiên bản: `edge-guideline-v2` (v2 thêm cạnh suy diễn) (26/11/2026). Dùng cho `python -m vckg.final_project.edge_eval`.

Mỗi mục là **một cạnh** `(subject) -[PREDICATE]-> (object)` kèm trạng thái hiển thị và tối đa 3 đoạn bằng chứng.
Trong mỗi đoạn, câu bằng chứng gốc nằm trong `[[...]]`; phần ngoài ngoặc là ngữ cảnh lân cận của cùng bài báo.
Người chấm **không** được thấy tier QA, lý do lọc hay phương pháp trích xuất. Chỉ dựa vào văn bản hiển thị;
không dùng hiểu biết bên ngoài để "cứu" một cạnh mà bài không nói.

## Năm tiêu chí (Y/N)

| Cột | Y khi |
|---|---|
| `endpoints_ok` | Cả hai node chỉ **đúng thực thể** tham gia quan hệ trong bài. Tên viết tắt, mã cổ phiếu, tên ngắn được chấp nhận nếu rõ ràng là cùng pháp nhân/người (VHM = Vinhomes, Sabeco = Tổng Công ty Bia - Rượu - NGK Sài Gòn). |
| `predicate_ok` | Loại quan hệ đúng theo định nghĩa bên dưới. |
| `direction_ok` | Chủ thể/đối tượng đúng chiều (bỏ qua với `JOINT_VENTURE_WITH`, `PARTNERS_WITH`: luôn Y). |
| `evidence_ok` | Ít nhất một đoạn bằng chứng **tự nó** (kể cả ngữ cảnh ±1 câu hiển thị) nói rõ quan hệ. |
| `status_ok` | Trạng thái hiển thị khớp cách bài nói (xem mục Trạng thái). |

`endpoints_ok = N` khi: node là chức danh/cụm chung ("Nữ giám đốc", "công ty du lịch", "Tập đoàn toàn cầu");
địa danh thay cho cơ quan ("Đà Nẵng" thay "Công an TP Đà Nẵng"); tên bị cắt ("Nguyễn Văn" thay "Nguyễn Văn Thứ",
"châu Âu" thay "Nhựa Châu Âu"); nhầm thương hiệu/sản phẩm/công ty con với pháp nhân khác ("Miss World" thay
"Miss World Vietnam", "Gemini" là sản phẩm); nhầm người (cha/con, người đứng trước trong danh sách).

**Gán `first_error`** = tiêu chí N đầu tiên theo thứ tự: `ENDPOINT`, `PREDICATE`, `DIRECTION`, `EVIDENCE`, `STATUS`
(để trống nếu cả 5 là Y). Ghi `notes` ngắn (≤ 25 từ) cho mọi mục có N.

## Định nghĩa quan hệ (S = chủ thể, O = đối tượng)

- `CHAIR_OF`: S là Chủ tịch (HĐQT/HĐTV/công ty) của O. Không phải Phó Chủ tịch, không phải chủ tịch một bộ phận/ủy ban con.
- `CEO_OF`: S là Tổng Giám đốc / CEO / Giám đốc điều hành / Giám đốc (người đứng đầu điều hành) của **chính pháp nhân O**.
  Sai nếu là Phó TGĐ, Giám đốc khối/mảng/chi nhánh/tài chính, hoặc CEO của công ty con khi O là công ty mẹ.
- `BOARD_MEMBER_OF`: S là thành viên/ủy viên HĐQT hoặc HĐTV của O (kể cả Phó Chủ tịch HĐQT; Chủ tịch HĐQT cũng là
  thành viên nên vẫn đúng). Sai nếu chỉ là Ban điều hành (Phó TGĐ), Ban kiểm soát, kế toán trưởng.
- `FOUNDED`: S sáng lập/đồng sáng lập/thành lập O. Góp vốn, đầu tư, rót tiền không phải sáng lập.
- `OWNS_SHARES_IN`: S sở hữu/nắm giữ cổ phần hoặc vốn góp của O (kể cả tỷ lệ nhỏ). Sở hữu sản phẩm, tài sản số,
  dự án không tính. Chỉ đăng ký mua → predicate đúng, status `PLANNED`.
- `SUBSIDIARY_OF`: S là công ty con / đơn vị trực thuộc / công ty thành viên của O.
- `ACQUIRED`: S mua lại, thâu tóm, sáp nhập O **hoặc** nhận chuyển nhượng / mua cổ phần, vốn của O (theo schema dự án,
  mua một phần vốn cũng là `ACQUIRED`). Bên bán không phải S.
- `LENDS_TO`: S cho vay / cấp tín dụng / giải ngân cho O. Xử lý nợ xấu, tài sản bảo đảm không đủ.
- `ISSUED_BOND`: S phát hành lô trái phiếu O; con số/mã của O phải đúng là của một lô (không phải tổng nhiều lô).
- `JOINT_VENTURE_WITH`: hai bên lập/góp vốn liên doanh, liên danh chung.
- `PARTNERS_WITH`: hai bên ký hợp tác, MoU, thỏa thuận đối tác. Chỉ "cùng tham dự", "cùng ngành" là sai.
- `SANCTIONED_BY`: S bị O xử phạt hành chính / đình chỉ / cảnh cáo / thu hồi giấy phép.
- `PROSECUTED_BY`: S bị O khởi tố, truy tố, bắt tạm giam (cơ quan tố tụng: công an, VKS, tòa). Bị khởi tố ≠ bị kết tội.
  Xử phạt hành chính (UBCKNN, Ủy ban Cạnh tranh) là `SANCTIONED_BY`, không phải `PROSECUTED_BY`.

## Cạnh suy diễn (`DERIVED_*`, chỉ có trong bản có cạnh suy diễn)

Cạnh suy diễn không trích từ một câu; nó được suy ra từ hai cạnh trích xuất có chung một node. Các đoạn bằng chứng hiển thị
là bằng chứng của hai cạnh gốc.
- `DERIVED_COLLEAGUE`: S và O **cùng đương nhiệm** lãnh đạo (Chủ tịch/TGĐ/thành viên HĐQT) một tổ chức.
- `DERIVED_INTERLOCK`: S và O là hai tổ chức có **chung một người** đương nhiệm lãnh đạo ở cả hai.
- `DERIVED_CO_SHAREHOLDER`: S và O **cùng đang** sở hữu cổ phần của một tổ chức.
Chấm `predicate_ok = Y` khi hai đoạn bằng chứng thực sự cho thấy cả hai vế (đúng người/tổ chức, đúng vai trò hoặc sở hữu,
cùng một tổ chức trung gian). `direction_ok` luôn Y. `status_ok = Y` nếu không đoạn nào cho thấy một vế đã kết thúc.

## Trạng thái

- `FACT`: bài khẳng định quan hệ đúng tại thời điểm bài viết (gồm cả sự kiện đã xảy ra: đã mua, đã bị phạt, đã khởi tố).
- `HISTORICAL`: quan hệ trong quá khứ ("nguyên", "cựu", "từng", "giai đoạn ... đến ...").
- `ENDED`: bài nói rõ quan hệ đã chấm dứt (miễn nhiệm/từ nhiệm có hiệu lực, thoái hết vốn).
  Mới **nộp đơn** từ nhiệm → chưa ENDED (vẫn FACT).
- `PLANNED`: dự kiến, đăng ký, kế hoạch, sẽ, đề xuất, chưa hoàn tất.
- `ALLEGED`: cáo buộc, nghi vấn, chưa xác nhận.
- `MIXED`: các bằng chứng nói các trạng thái khác nhau; `status_ok = Y` nếu các đoạn hiển thị thực sự khác trạng thái.

`HISTORICAL`/`ENDED`/`FACT` đều được coi là quan hệ có thật; nhầm giữa chúng chỉ làm sai `status_ok`, không làm sai các tiêu chí khác.

## Kết luận

- **relaxed-correct** = endpoints ∧ predicate ∧ direction ∧ evidence.
- **strict-correct** = relaxed ∧ status.

Khi các bằng chứng mâu thuẫn: chấm theo đoạn ủng hộ tốt nhất cho `evidence_ok`, nhưng `endpoints_ok`/`predicate_ok`
phải đúng với đoạn đó.
