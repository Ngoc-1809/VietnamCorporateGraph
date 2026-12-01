# Vietnam Corporate Knowledge Graph (VCKG)

Đồ thị tri thức về **doanh nghiệp, ngân hàng, lãnh đạo và cơ quan quản lý Việt Nam**, xây dựng tự động từ bài báo kinh tế
tiếng Việt (CafeF, Vietstock). Mỗi cạnh có bằng chứng là câu báo gốc (URL, offset, ngày đăng, phương pháp trích xuất) và
trạng thái sự kiện. Không tạo cạnh từ đồng xuất hiện, từ hồ sơ doanh nghiệp hay từ Wikipedia/Wikidata.

Đề tài 17 — nhóm 2. Báo cáo nộp: [`reports/final/`](reports/final/).

## Kết quả (01/12/2026)

Thu thập và xử lý NLP **50.000 bài báo** (CafeF 32.662, Vietstock 17.338; 49.981 bài xử lý thành công).

### Bản đồ thị chính — 10k

Snapshot `20261201-kg-full-v23`. File đồ thị (CSV + GraphML, không kèm câu trích báo):
[`exports/vckg-graph-10k/`](exports/vckg-graph-10k/).

| Chỉ số | Giá trị |
|---|---:|
| Node thực thể | **9.864** — người 4.746, tổ chức 4.664, lô trái phiếu 200, ngân hàng 142, cơ quan 112 |
| Cạnh (bộ ba chủ thể–quan hệ–đối tượng duy nhất) | **10.343** |
| Loại quan hệ | **13** |
| Câu bằng chứng | 21.009, từ 11.055 bài báo |
| Thành phần liên thông | 1.691; lớn nhất 5.466 node (55%) |
| Cộng đồng Louvain | 1.753 |
| Đường đi ngắn nhất trung bình (thành phần lớn nhất, tính chính xác) | **5,74** (đồ thị ngẫu nhiên G(n,m) cùng kích thước: 9,48) |
| Đường kính thành phần lớn nhất | 17 |
| Hệ số phân cụm (thành phần lớn nhất) | 0,055 (đồ thị ngẫu nhiên: 0,00041) |
| Hệ số thế giới nhỏ σ = (C/C_rand)/(L/L_rand) | ≈ 225 |
| k-core lớn nhất (hạt nhân) | 4 — 7 node |

Quan hệ: `OWNS_SHARES_IN` 2.899, `CEO_OF` 1.889, `CHAIR_OF` 1.621, `BOARD_MEMBER_OF` 897, `SANCTIONED_BY` 873,
`PROSECUTED_BY` 506, `PARTNERS_WITH` 453, `FOUNDED` 313, `SUBSIDIARY_OF` 306, `ACQUIRED` 265, `ISSUED_BOND` 200,
`JOINT_VENTURE_WITH` 92, `LENDS_TO` 29. Trạng thái: FACT 8.817, HISTORICAL 657, PLANNED 403, ENDED 400, ALLEGED 66.

Theo mức xác nhận (`support_tier`): A — bộ ba có ở ≥ 2 bài hoặc được cả luật lẫn LLM trích: 4.113; B — sự kiện xử phạt/khởi
tố có cơ quan cụ thể: 1.133; B — mẫu luật cấu trúc, một câu: 1.904; C — chỉ LLM, một câu: 3.193.

Đường đi ngắn hơn và phân cụm cao hơn hẳn đồ thị ngẫu nhiên (σ ≫ 1) cho thấy tính chất thế giới nhỏ trong thành phần lớn
nhất. Chi tiết (top PageRank, cộng đồng lớn nhất, thành viên hạt nhân): `exports/vckg-graph-10k/network_stats.json`;
tính lại bằng `uv run python -m vckg.kg.stats`. Các chỉ số này cũng được tính lại ngay trong Neo4j (Graph Data Science) và
khớp với bản dựng (xem mục Neo4j).
74% node chỉ có một cạnh: phần lớn công ty và người chỉ xuất hiện một lần trên báo, còn mạng sở hữu có dạng cây; 444 người giữ
vai trò ở ≥ 2 tổ chức là các cầu nối chính giữa các cụm doanh nghiệp.

### Bản lõi — 5k

Snapshot `20261201-kg-core-v23`: chỉ giữ cạnh tầng A và tầng B sự kiện. **4.821 node, 5.227 cạnh, 13 loại quan hệ**,
15.367 câu bằng chứng từ 8.497 bài; 635 thành phần liên thông, lớn nhất 3.122 node (đường đi ngắn nhất trung bình 5,42 so
với 9,18 ở đồ thị ngẫu nhiên, σ ≈ 216). Dùng khi cần tập cạnh được xác nhận chặt hơn, ví dụ cho hỏi đáp có trích dẫn.

## Pipeline

```text
1. Thu thập   discover (sitemap/RSS, chấm điểm slug) -> acquire (robots.txt, ≥2,5 s/host, chỉ nguồn cleared) -> queue/raw pages
2. NLP        process (chunk 200 bài, 1 worker GPU) -> jobs/pipeline_worker:
              GLiNER NER -> entity linking (registry định danh) -> mẫu luật quan hệ + Qwen 3.5 9B (Ollama)
              -> kiểm tra cứng + hybrid QA (PASS / QUARANTINE / REJECT, lý do theo từng câu)
3. Gộp        graph/aggregate -> graph/preview -> entity_resolution/v2 (Global ER, có log và lý do)
4. Đồ thị     python -m vckg.kg build --er <ER v2> [--profile full|core]: một lệnh, mọi bước ghi vào cùng một
              derived/unified.sqlite, mỗi bước có bảng log riêng
              assemble   bằng chứng ER v2 + phán quyết QA từng câu (nối chính xác) -> câu đủ điều kiện -> một cạnh/bộ ba
              names      tên tổ chức đầy đủ lấy từ chính bài báo
              gate       luật chất lượng theo câu, trạng thái, support_tier (A/B/C)
              precision  luật theo cạnh: tên tổ chức chung chung, cơ quan địa phương thiếu địa danh, lô trái phiếu
                         ghi mệnh giá một tờ, tên người viết tắt; cạnh chỉ có LLM thiếu đầu mút trong câu hoặc là "mua lại"
              merge      gộp hiển thị: bí danh, mã CK/thương hiệu/tên pháp lý, cách viết địa danh của cơ quan,
                         người cùng họ tên (giữ dấu) ở cùng công ty
              analyse    PageRank, Louvain, k-core, thế giới nhỏ
5. Sử dụng    final_project/app (FastAPI + Sigma.js: chân dung node, quan hệ 2 node, cộng đồng, GraphRAG có trích dẫn)
              final_project/edge_eval (lấy mẫu kiểm tra phân tầng, chấm điểm)
              final_project/neo4j_sync: nạp đồ thị vào Neo4j, (:KGEntity)-[:CHAIR_OF|CEO_OF|...]->(:KGEntity)
              final_project/neo4j_gds: PageRank, WCC, Louvain, k-core, betweenness chạy trong Neo4j
              kg/export: xuất CSV + GraphML + chỉ số cho exports/
```

Quy tắc chính (chi tiết trong `config/relations.yaml`):

- Mỗi cạnh `(subject, predicate, object)` duy nhất, nhiều bản ghi bằng chứng; người chỉ gộp giữa các bài khi cùng họ tên
  đầy đủ, giữ nguyên dấu (Thiện ≠ Thiền), và cùng (hoặc trực tiếp liên quan) tổ chức; không gộp hai công ty khác mã chứng
  khoán.
- Trạng thái: FACT, HISTORICAL, ENDED, PLANNED, ALLEGED; DENIED không bao giờ tạo cạnh. "Khởi tố" ≠ "kết tội".
- LLM chỉ làm chặt thêm: quote phải nằm trong câu nguồn; độ tự tin LLM không lưu như xác suất.
- Registry từ cổng tài chính và `config/identity_aliases.yaml` chỉ dùng để định danh, không sinh cạnh.

## Chạy bản demo (không cần GPU, crawler hay dữ liệu thô)

Dữ liệu đồ thị (có trích đoạn báo) không nằm trên GitHub mà ở ZIP riêng do nhóm chia sẻ, mỗi bản một file:

| Bản | File | Dung lượng | SHA-256 |
|---|---|---:|---|
| 10k (chính) | `vckg-demo-20261201-kg-full-v23.zip` | ≈ 21 MB | `a9ec9f833cf330c53cfff0ee74328cfe9b7ac10f225bc9039a7a0b64d666334d` |
| Lõi 5k | `vckg-demo-20261201-kg-core-v23.zip` | ≈ 22 MB | `a5128e859e3493c9faa49e61378047f288153861b9b266f55e2f28283e26ab05` |

Cần Windows PowerShell, Git, Python 3.11 (`py -3.11`) và Internet để cài vài thư viện.

```powershell
git clone https://github.com/Ngoc-1809/VietnamCorporateGraph.git
cd .\VietnamCorporateGraph
.\scripts\install-shared-demo.ps1 -Archive "D:\Downloads\vckg-demo-20261201-kg-full-v23.zip"
.\scripts\start-shared-demo.ps1        # http://127.0.0.1:8765/  (-Port 8766 nếu cổng bận)
```

`install-shared-demo.ps1` tạo `.venv`, kiểm SHA-256 và `integrity_check` của từng SQLite, rồi trỏ `ACTIVE.txt` tới bản
giải nén. `http://127.0.0.1:8765/api/health` phải trả `ok: true`. Nếu PowerShell chặn script:
`Set-ExecutionPolicy -Scope Process Bypass`. Không có Ollama thì phần trả lời đường đi vẫn có đồ thị và dẫn chứng, chỉ
không có câu diễn đạt do Qwen sinh.

**Quan hệ 2 node** (nút "Tìm quan hệ 2 node" hoặc từ chân dung một node): chọn hai thực thể, ứng dụng tìm tối đa 10 đường
ngắn nhất (tối đa 6 bước) và cho biết mỗi đường đi qua những ai, bằng quan hệ gì, chiều nào, bao nhiêu bài báo. Có thể chỉ
đi qua một nhóm quan hệ (lãnh đạo, sở hữu, tín dụng, hợp tác, xử phạt), bỏ qua cơ quan nhà nước (tránh nối hai công ty chỉ
vì cùng bị một cơ quan xử phạt), chỉ lấy quan hệ đang hiệu lực hoặc cạnh được xác nhận chắc. Mỗi đường có độ mạnh (từ số bài
báo, mức xác nhận và trạng thái của từng cạnh); kèm **node trung gian then chốt** (tỉ lệ đường ngắn nhất đi qua), **điểm
chung trực tiếp** của hai node và đối chiếu số bước ngắn nhất bằng Cypher `allShortestPaths` trên Neo4j. Đường được chọn tô
màu trên đồ thị; nút "Giải thích đường này" nhờ Qwen 3.5 9B tóm tắt đường đi, chỉ dựa vào câu bằng chứng của các cạnh trên
đường. API: `GET /api/relation`, `POST /api/relation/explain`; liên kết chia sẻ dạng `/?view=relation&a=<node_id>&b=<node_id>`.

**Quan hệ đặc biệt** (tab "Đặc biệt"): những quan hệ khác thường mà cấu trúc mạng làm lộ ra, thay vì các quan hệ hiển
nhiên trong cùng một tập đoàn. Phân tích chạy trên mạng doanh nghiệp (người, công ty, ngân hàng; bỏ cơ quan nhà nước, trái
phiếu và cạnh xử phạt/khởi tố), chia thành các cụm bằng Louvain; quan hệ trong cùng cụm hoặc giữa hai tên cùng thương hiệu
(Masan Group / Masan Consumer) không được tính. Bốn loại:

- **Cầu nối**: cạnh nối hai cụm khác nhau mà hai đầu không có đối tác chung; xếp theo mức hiếm của liên kết giữa hai cụm và
  khoảng cách giữa hai đầu nếu bỏ cạnh đó (cầu nối cục bộ theo Granovetter, lỗ hổng cấu trúc theo Burt).
- **Người kết nối**: một người ngồi ghế ở các tổ chức thuộc cụm khác nhau, vốn không liên hệ (hoặc rất xa) nếu không có
  người đó.
- **Nhiều mặt**: hai tổ chức vừa sở hữu, vừa tín dụng, vừa hợp tác với nhau.
- **Sở hữu vòng**: A sở hữu B, B (qua C, D) sở hữu lại A; vòng hai bên chỉ tính khi cả hai chiều đều là sở hữu cổ phần
  hoặc mua lại.

Mặc định chỉ dùng cạnh xác nhận chéo hoặc trích bằng luật/sự kiện, vì cạnh bất thường cũng là loại dễ trích sai nhất; cạnh
chỉ do LLM trích là tùy chọn. Mỗi kết quả có lý do, câu bằng chứng, đồ thị nhỏ minh họa và nút tìm đường giữa hai đầu.
API: `GET /api/special?kind=bridge|interlock|multiplex|cycle&include_llm=false`; liên kết dạng `/?view=special&kind=bridge`.

Các chế độ khác: **Tổng quan** theo cộng đồng, **Toàn mạng**, **Cộng đồng**, **Quanh node**; lọc theo loại thực thể/quan hệ,
bậc và độ sâu; click node/cạnh để xem URL và câu bằng chứng. Mã giao diện ở `frontend/main.js`, bản build sẵn ở
`src/vckg/final_project/static/app.js` (build lại: `npm ci --prefix frontend` rồi `npm run build --prefix frontend`).

## Chạy trên máy xử lý dữ liệu

Thiết kế cho Windows, root cố định `T:\VietnamCorporateGraph`; venv, model, cache và dữ liệu đều nằm dưới root.

```powershell
cd T:\VietnamCorporateGraph
. .\scripts\enter-project.ps1          # bắt buộc trước mọi lệnh python/uv/ollama
.\scripts\verify-storage.ps1
.\scripts\setup-env.ps1                # lần đầu
uv run pytest                          # 463 test offline
uv run ruff check

.\scripts\start-final-project.ps1              # mở đồ thị theo ACTIVE.txt (kèm nạp Neo4j; -NoNeo4j để bỏ qua)
.\scripts\rebuild-final-project.ps1 -Neo4j     # dựng lại bước 3-4 từ dữ liệu campaign có sẵn (bản 10k), nạp Neo4j, chạy GDS
.\scripts\rebuild-final-project.ps1 -Core      # bản lõi
.\scripts\export-shared-demo.ps1               # đóng gói ZIP demo từ ACTIVE.txt vào dist/
```

### Neo4j

Đồ thị được lưu trong Neo4j Community (`runtime\neo4j`, chỉ nghe 127.0.0.1) dưới dạng `(:KGEntity)` và 13 kiểu quan hệ
(`CHAIR_OF`, `OWNS_SHARES_IN`, ...). Node mang sẵn `pagerank`, `community`, `core_number`, `degree`; quan hệ mang
`factual_status`, `support_tier`, số câu/bài bằng chứng và URL bài nguồn.

```powershell
.\scripts\start-neo4j.ps1
uv run python -m vckg.final_project.neo4j_sync          # nạp snapshot trong ACTIVE.txt (9.864 node, 10.343 quan hệ)
uv run python -m vckg.final_project.neo4j_sync --gds    # nạp rồi chạy thuật toán ngay trong Neo4j
```

Thuật toán mạng chạy trực tiếp trong Neo4j bằng Graph Data Science (bản Community đi kèm Neo4j, plugin trong
`runtime\neo4j\plugins`): PageRank, thành phần liên thông (WCC), Louvain, k-core và betweenness, ghi lại vào node dưới dạng
`gds_pagerank`, `gds_component`, `gds_community`, `gds_core`, `gds_betweenness`. Lệnh `--gds` đồng thời đối chiếu với kết
quả NetworkX của bản dựng và ghi `derived/neo4j_gds.json`: PageRank tương quan hạng Spearman ≈ 1,0, thành phần liên thông và
k-core trùng hoàn toàn, Louvain ra số cộng đồng gần bằng (Louvain phụ thuộc thứ tự duyệt nên hai cài đặt không bao giờ trùng
hẳn; chỉ số ARI khoảng 0,8). Nạp lại cùng một snapshot sẽ thay thế bản đã nạp trước đó.

Truy vấn mẫu (thống kê quan hệ, top PageRank, hạt nhân k-core, cộng đồng, chân dung node, đường đi multi-hop, người giữ
nhiều ghế, cơ quan xử phạt; các bước GDS viết bằng Cypher, kể cả đường ngắn nhất có trọng số Dijkstra):
[`docs/neo4j_queries.cypher`](docs/neo4j_queries.cypher). Mở Neo4j Browser tại
`http://127.0.0.1:7474` hoặc chạy bằng `cypher-shell`.

Chiến dịch thu thập/NLP (chỉ chạy khi chủ động muốn cào thêm; cần GPU và Ollama `qwen3.5:9b` từ `runtime\ollama`):
`start-campaign.ps1 [-Resume]`, `status-campaign.ps1`, `monitor-campaign.ps1`, `stop-campaign.ps1`. Việc chạy lâu dùng
`scripts\run-job.ps1` (tách khỏi terminal, log ở `logs\jobs`). Global ER riêng: `scripts\er-v2.ps1`. Neo4j (tùy chọn,
`runtime\neo4j`): `start-neo4j.ps1`, `verify-neo4j.ps1`, `stop-neo4j.ps1`.

Lấy mẫu kiểm tra cạnh (phân tầng theo `support_tier`, mỗi bài một cạnh, loại bài đã dùng) và tính điểm theo
[`docs/edge_annotation_guideline.md`](docs/edge_annotation_guideline.md):

```powershell
uv run python -m vckg.final_project.edge_eval sample data\final_project\<snapshot> --out data\evaluation\<tên> --per-stratum 60 --seed <số mới> --strata-column support_tier
uv run python -m vckg.final_project.edge_eval score data\evaluation\<tên> --labels labels_A.csv labels_B.csv
```

## Nguồn và tuân thủ

- Chỉ crawl nguồn `cleared: true` trong `config/crawl_compliance.yaml`: CafeF, Vietstock. VnEconomy và Báo Đầu tư bị loại
  vì điều khoản yêu cầu đồng ý bằng văn bản.
- Tuân thủ robots.txt, rate limit ≥ 2,5 s/host (có audit log), backoff; không vượt login/paywall/anti-forgery.
- Bài báo thô, DB, model, cache, phiếu chấm có trích đoạn báo **không đưa lên Git** (xem `.gitignore`).

## Cấu trúc repository

```text
config/        relations.yaml (mẫu quan hệ, chính sách trạng thái/endpoint), crawl_compliance.yaml, identity_aliases.yaml
docs/          hướng dẫn chấm cạnh, truy vấn Cypher mẫu (neo4j_queries.cypher)
frontend/      mã nguồn giao diện đồ thị (Sigma.js)
scripts/       PowerShell: môi trường, campaign, dựng đồ thị, demo, Neo4j
src/vckg/
  campaign/            discover, acquire, process, supervisor, queue
  crawlers/, preprocessing/, storage/   thu thập, chuẩn hóa văn bản, SQLite/JSONL
  ner/, entity_linking/, relation_extraction/, validation/   NLP, liên kết thực thể, trích quan hệ, QA
  jobs/                pipeline_worker (xử lý từng chunk có checkpoint)
  graph/               aggregate, preview, neo4j_validated, projection
  entity_resolution/   Global ER v2
  kg/                  dựng đồ thị: pipeline (lệnh build), assemble, gate, precision, merge, names, stats, export,
                       rules / name_rules / role_rules / generic_repair (luật thuần), schema
  final_project/       ứng dụng: app + static, graph_view, relation_paths, special_relations, share,
                       neo4j_sync, neo4j_gds, edge_eval
tests/         unit test offline (integration test đánh dấu @pytest.mark.integration)
exports/       vckg-graph-10k/ (nodes.csv, edges.csv, graph.graphml, metrics.json, network_stats.json)
reports/       final/ (báo cáo nộp), campaign summaries
```

Các module thử nghiệm và báo cáo của các giai đoạn trước đã được dọn khỏi nhánh chính; có thể xem lại trong lịch sử commit.

## Hạn chế

- Trạng thái sự kiện là phần khó nhất: dễ nhầm "đã kết thúc" khi bài chỉ nói giảm tỷ lệ sở hữu, hay "dự kiến" khi chỉ phần
  tăng thêm là kế hoạch.
- Đồ thị thưa (≈ 1,05 cạnh/node ở bản 10k): đa số thực thể chỉ xuất hiện một lần; nhiều công ty chưa niêm yết không có trong nguồn
  định danh nên chỉ có định danh từ bài báo.
- Người cùng tên ở các tổ chức không liên quan được giữ riêng (thận trọng để tránh tạo quan hệ giả).
