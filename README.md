# Vietnam Corporate Knowledge Graph (VCKG)

Đồ thị tri thức về **doanh nghiệp, ngân hàng, lãnh đạo và cơ quan quản lý Việt Nam**, xây dựng tự động từ bài báo kinh tế
tiếng Việt (CafeF, Vietstock). Mỗi cạnh có bằng chứng là câu báo gốc (URL, offset, ngày đăng, phương pháp trích xuất) và
trạng thái sự kiện. Không tạo cạnh từ đồng xuất hiện, từ hồ sơ doanh nghiệp hay từ Wikipedia/Wikidata.

Đề tài 17 — nhóm 2. Báo cáo nộp: [`reports/final/`](reports/final/).

## Kết quả (02/12/2026)

Thu thập và xử lý NLP **51.500 bài báo** (CafeF 33.478, Vietstock 18.022; 51.480 bài xử lý thành công).

### Bản đồ thị chính — 10k

Snapshot `20261203-kg-full-v26`. File đồ thị (CSV + GraphML, không kèm câu trích báo):
[`exports/vckg-graph-10k/`](exports/vckg-graph-10k/).

| Chỉ số | Giá trị |
|---|---:|
| Node thực thể | **9.987** — người 4.800, tổ chức 4.717, lô trái phiếu 212, ngân hàng 145, cơ quan 113 |
| Cạnh (bộ ba chủ thể–quan hệ–đối tượng duy nhất) | **10.481** |
| Loại quan hệ | **13** |
| Câu bằng chứng | 21.372, từ 11.272 bài báo |
| Thành phần liên thông | 1.711; lớn nhất 5.535 node (55%) |
| Cộng đồng Louvain | 1.769 |
| Đường đi ngắn nhất trung bình (thành phần lớn nhất, tính chính xác) | **5,77** (đồ thị ngẫu nhiên G(n,m) cùng kích thước: 9,51) |
| Đường kính thành phần lớn nhất | 17 |
| Hệ số phân cụm (thành phần lớn nhất) | 0,055 (đồ thị ngẫu nhiên, giá trị kỳ vọng 2m/n(n−1): 0,00043) |
| Hệ số thế giới nhỏ σ = (C/C_rand)/(L/L_rand) | ≈ 209 |
| k-core lớn nhất (hạt nhân) | 4 — 7 node |

Quan hệ: `OWNS_SHARES_IN` 2.943, `CEO_OF` 1.920, `CHAIR_OF` 1.637, `BOARD_MEMBER_OF` 906, `SANCTIONED_BY` 879,
`PROSECUTED_BY` 510, `PARTNERS_WITH` 443, `FOUNDED` 316, `SUBSIDIARY_OF` 314, `ACQUIRED` 273, `ISSUED_BOND` 212,
`JOINT_VENTURE_WITH` 96, `LENDS_TO` 32. Trạng thái: FACT 8.849, HISTORICAL 669, ENDED 489, PLANNED 408, ALLEGED 66.
Chủ tịch/tổng giám đốc mà bài báo sau đưa tin đã bầu/bổ nhiệm người khác được ghi ENDED, kèm cạnh của người kế nhiệm
(`edges.superseded_by`, bước `succession` của bản dựng).

Theo mức xác nhận (`support_tier`): A — bộ ba có ở ≥ 2 bài hoặc được cả luật lẫn LLM trích: 4.184; B — sự kiện xử phạt/khởi
tố có cơ quan cụ thể: 1.137; B — mẫu luật cấu trúc, một câu: 1.942; C — chỉ LLM, một câu: 3.218.

Đường đi ngắn hơn và phân cụm cao hơn hẳn đồ thị ngẫu nhiên (σ ≫ 1) cho thấy tính chất thế giới nhỏ trong thành phần lớn
nhất. C_rand lấy giá trị kỳ vọng vì với bậc trung bình ≈ 2,4 một đồ thị ngẫu nhiên chỉ có vài tam giác, hệ số phân cụm đo trên
vài mẫu dao động tới mười lần giữa các lần sinh. Chi tiết (top PageRank, cộng đồng lớn nhất, thành viên hạt nhân): `exports/vckg-graph-10k/network_stats.json`;
tính lại bằng `uv run python -m vckg.kg.stats`. Các chỉ số này cũng được tính lại ngay trong Neo4j (Graph Data Science) và
khớp với bản dựng (xem mục Neo4j).
74% node chỉ có một cạnh: phần lớn công ty và người chỉ xuất hiện một lần trên báo, còn mạng sở hữu có dạng cây; 447 người giữ
vai trò ở ≥ 2 tổ chức là các cầu nối chính giữa các cụm doanh nghiệp.

### Bản lõi — 5k

Snapshot `20261202-kg-core-v25`: chỉ giữ cạnh tầng A và tầng B sự kiện. **4.875 node, 5.304 cạnh, 13 loại quan hệ**,
15.661 câu bằng chứng từ 8.669 bài; 639 thành phần liên thông, lớn nhất 3.162 node (đường đi ngắn nhất trung bình 5,43 so
với 9,15 ở đồ thị ngẫu nhiên, σ ≈ 113). Dùng khi cần tập cạnh được xác nhận chặt hơn, ví dụ cho hỏi đáp có trích dẫn.

## Pipeline

![Pipeline VCKG](docs/pipeline.png)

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
                         người cùng họ tên (giữ dấu) ở cùng công ty; sau khi gộp, cạnh nào sai loại chủ thể/đối
                         tượng so với config/relations.yaml bị bỏ (có log)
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
| 10k (chính) | `vckg-demo-20261203-kg-full-v26.zip` | ≈ 21 MB | `462c27c8bb1aa70dd2fc956ce93a5ba5335bd62ec4edf41c006c3ec0a799502b` |
| Lõi 5k | `vckg-demo-20261202-kg-core-v25.zip` | ≈ 22 MB | `e1a852327e1e8caa3dc436c4fef9dc93db44c2ec2b938e5e979446eb0889acae` |

Cần Windows PowerShell, Git, Python 3.11 (`py -3.11`) và Internet để cài vài thư viện.

```powershell
git clone https://github.com/Ngoc-1809/VietnamCorporateGraph.git
cd .\VietnamCorporateGraph
.\scripts\install-shared-demo.ps1 -Archive "D:\Downloads\vckg-demo-20261203-kg-full-v26.zip"
.\scripts\start-shared-demo.ps1        # http://127.0.0.1:8765/  (-Port 8766 nếu cổng bận)
```

`install-shared-demo.ps1` tạo `.venv`, kiểm SHA-256 và `integrity_check` của từng SQLite, rồi trỏ `ACTIVE.txt` tới bản
giải nén. `http://127.0.0.1:8765/api/health` phải trả `ok: true`. Nếu PowerShell chặn script:
`Set-ExecutionPolicy -Scope Process Bypass`. Không có Ollama thì phần trả lời đường đi vẫn có đồ thị và dẫn chứng, chỉ
không có câu diễn đạt do Qwen sinh.

Trang web gồm năm phần (điều hướng bằng `#/…`, ví dụ `/#/e/org:vingroup`):

- **Trang chủ**: ô tìm theo tên hoặc mã cổ phiếu, dải sự kiện mới (theo ngày bài báo), sơ đồ cơ cấu mẫu, danh bạ theo
  lĩnh vực (ngân hàng, chứng khoán, tập đoàn, doanh nhân, cơ quan quản lý) và ô tra quan hệ hai bên.
- **Hồ sơ** doanh nghiệp, ngân hàng, cơ quan hoặc cá nhân (`#/e/<node_id>`): sơ đồ cơ cấu (cổ đông và công ty mẹ ở trên,
  công ty con ở dưới, lãnh đạo bên trái, đối tác, giao dịch và pháp lý bên phải; nét đứt là quan hệ đã kết thúc), tóm tắt
  bằng lời, bảng theo nhóm quan hệ với trạng thái (đương nhiệm, đã thôi kèm người được bầu thay, dự kiến), dòng thời gian
  và câu trích dẫn kèm nguồn, ngày bài và liên kết bài gốc. Bấm một bên trên sơ đồ để xem bằng chứng, bấm đúp để chuyển
  sang hồ sơ của bên đó (các bên chung giữ nguyên và trượt về chỗ mới). Dữ liệu sai lệch, ví dụ hai chủ tịch cùng
  "đương nhiệm", được hiện đúng như trong đồ thị.
- **Tra quan hệ** (`#/quan-he?a=<node_id>&b=<node_id>`): các chuỗi quan hệ ngắn nhất (tối đa 5 bước) giữa hai bên, vẽ
  từng bước kèm câu bằng chứng; trung gian hay gặp và bên liên hệ trực tiếp với cả hai; tùy chọn bỏ qua cơ quan nhà nước
  (tránh nối hai công ty chỉ vì cùng bị một cơ quan xử phạt) và chỉ lấy quan hệ hiện hành.
- **Toàn cảnh mạng** (`#/mang`): chỉ số mạng giải thích bằng lời (khoảng cách trung bình so với mạng ngẫu nhiên, mức tụ
  cụm, độ liên thông), số quan hệ theo loại, các cộng đồng (bấm để xem bên trong bằng WebGL, bố cục tính trước nên lần nào
  cũng giống nhau) và **quan hệ đáng chú ý**: cầu nối giữa hai cụm, người giữ ghế ở các cụm không liên hệ, hai tổ chức gắn
  với nhau nhiều mặt, sở hữu vòng (`GET /api/special?kind=bridge|interlock|multiplex|cycle`).
- **Trợ lý** (`#/tro-ly`): chatbot hỏi đáp trên đồ thị (mô tả ở `docs/chatbot-plan.md`), trả lời dần từng chữ, mỗi ý đánh
  số nguồn; cột bên phải hiện thẻ nguồn và sơ đồ nhỏ của các quan hệ được dẫn, rê chuột lên số để tô sáng. Khi tên trùng
  nhiều người, các lựa chọn hiện thành nút. Hội thoại được lưu trong trình duyệt. Trang thử nghiệm thô vẫn ở `/chat-test`.

Không có Ollama thì trợ lý trả lời theo mẫu từ dữ kiện của đồ thị. Liên kết chia sẻ dạng cũ (`/?view=relation&a=…&b=…`,
`/?view=ask&q=…`, `/?view=special&kind=…`) tự chuyển sang trang tương ứng. API của trang web nằm ở `/api/site/*`
(`home`, `search`, `entity/<node_id>`, `edges`, `network`); các API cũ (`/api/relation`, `/api/graph/*`, `/api/ask`,
`/api/summary`) vẫn giữ. Mã giao diện ở `frontend/` (`main.js` và `src/`), bản build sẵn ở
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
uv run python -m vckg.final_project.neo4j_sync          # nạp snapshot trong ACTIVE.txt (9.987 node, 10.481 quan hệ)
uv run python -m vckg.final_project.neo4j_sync --gds    # nạp rồi chạy thuật toán ngay trong Neo4j
```

Thuật toán mạng chạy trực tiếp trong Neo4j bằng Graph Data Science (bản Community đi kèm Neo4j, plugin trong
`runtime\neo4j\plugins`): PageRank, thành phần liên thông (WCC), Louvain, k-core và betweenness, ghi lại vào node dưới dạng
`gds_pagerank`, `gds_component`, `gds_community`, `gds_core`, `gds_betweenness`. Lệnh `--gds` đồng thời đối chiếu với kết
quả NetworkX của bản dựng và ghi `derived/neo4j_gds.json`: PageRank tương quan hạng Spearman ≈ 1,0, thành phần liên thông và
k-core trùng hoàn toàn, Louvain ra số cộng đồng gần bằng (Louvain phụ thuộc thứ tự duyệt nên hai cài đặt không bao giờ trùng
hẳn; chỉ số ARI khoảng 0,84). Nạp lại cùng một snapshot sẽ thay thế bản đã nạp trước đó.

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
frontend/      mã nguồn giao diện web (trang chủ, hồ sơ, tra quan hệ, toàn cảnh mạng, trợ lý)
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
