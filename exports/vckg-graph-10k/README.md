# VCKG — bản đồ thị 10k

Bản đồ thị chính của dự án (`20261209-kg-full-v26p`), xuất từ SQLite mà giao diện web đọc.

| File | Nội dung |
|---|---|
| `nodes.csv` | 9.984 thực thể: `node_id`, tên, loại, trạng thái định danh, bí danh, bậc, PageRank, cộng đồng Louvain, k-core, thành phần liên thông |
| `edges.csv` | 10.476 quan hệ: chủ thể, loại quan hệ, đối tượng, trạng thái, tầng xác nhận, số câu/bài bằng chứng, URL các bài báo nguồn, ngày đăng sớm nhất/muộn nhất |
| `graph.graphml` | cùng dữ liệu dạng đồ thị có hướng (mở bằng Gephi, Cytoscape, NetworkX) |
| `metrics.json` | các chỉ số đồ thị |
| `network_stats.json` | thế giới nhỏ, top PageRank, cộng đồng lớn nhất, hạt nhân k-core |

Câu trích từ bài báo không đưa vào đây (bản quyền nội dung báo); mỗi cạnh vẫn có URL bài gốc để tra lại. Bản đầy đủ có
câu bằng chứng nằm trong ZIP demo (xem README chính).

Tạo lại bằng `uv run python -m vckg.kg.export data/final_project/<snapshot> exports/vckg-graph-10k`.
