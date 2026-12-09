# Vietnam Corporate Knowledge Graph (VCKG)

Đồ thị tri thức về **doanh nghiệp, ngân hàng, lãnh đạo và cơ quan quản lý Việt Nam**, xây dựng tự động từ bài báo kinh tế
tiếng Việt (CafeF, Vietstock). Mỗi cạnh có bằng chứng là câu báo gốc (URL, offset, ngày đăng, phương pháp trích xuất) và
trạng thái sự kiện. Không tạo cạnh từ đồng xuất hiện, từ hồ sơ doanh nghiệp hay từ Wikipedia/Wikidata.

Đề tài 17 (mạng lưới lãnh đạo doanh nghiệp, tập đoàn và ngân hàng Việt Nam), nhóm 2. Báo cáo được nộp riêng, không nằm
trong repository.

## Kết quả (09/12/2026)

Thu thập và xử lý NLP **51.500 bài báo** (CafeF 33.478, Vietstock 18.022; 51.480 bài xử lý thành công).

### Bản đồ thị chính

Snapshot `20261209-kg-full-v26p` (`ACTIVE.txt` trỏ tới bản này): bản dựng `20261203-kg-full-v26` cộng thêm ba lần gộp
người viết tay (`config/person_merges.yaml`, ví dụ "ông Quân Anh" và "Phạm Nhật Quân Anh" trong cùng loạt bài). Bước này
chạy bằng `python -m vckg.kg.person_merge` trên một bản sao, không sửa snapshot gốc.

| Chỉ số | Giá trị |
|---|---:|
| Node thực thể | **9.984**: người 4.797, tổ chức 4.717, lô trái phiếu 212, ngân hàng 145, cơ quan 113 |
| Cạnh (bộ ba chủ thể–quan hệ–đối tượng duy nhất) | **10.476** |
| Loại quan hệ | **13** |
| Câu bằng chứng | 21.372, từ 11.272 bài báo |
| Thành phần liên thông | 1.711; lớn nhất 5.532 node (55%) |
| Cộng đồng Louvain | 1.771 |
| Đường đi ngắn nhất trung bình (thành phần lớn nhất) | **5,77** (đồ thị ngẫu nhiên G(n,m) cùng kích thước: 9,50) |
| Đường kính thành phần lớn nhất | 17 |
| Tỷ lệ tam giác (transitivity, thành phần lớn nhất) | 0,0059, gấp khoảng 14 lần đồ thị ngẫu nhiên |
| Chỉ số thế giới nhỏ S (Humphries & Gurney 2008) | **≈ 22,5** |
| k-core lớn nhất (hạt nhân) | 4, gồm 7 node; 8.639 node chỉ ở lõi 1 |

Quan hệ: `OWNS_SHARES_IN` 2.943, `CEO_OF` 1.918, `CHAIR_OF` 1.635, `BOARD_MEMBER_OF` 905, `SANCTIONED_BY` 879,
`PROSECUTED_BY` 510, `PARTNERS_WITH` 443, `FOUNDED` 316, `SUBSIDIARY_OF` 314, `ACQUIRED` 273, `ISSUED_BOND` 212,
`JOINT_VENTURE_WITH` 96, `LENDS_TO` 32. Trạng thái: FACT 8.844, HISTORICAL 669, ENDED 489, PLANNED 408, ALLEGED 66.
Khi một bài báo sau đưa tin chủ tịch hoặc tổng giám đốc đã được bầu, bổ nhiệm người khác, cạnh cũ được ghi ENDED và trỏ
tới cạnh của người kế nhiệm (`edges.superseded_by`, bước `succession` của bản dựng).

Theo mức xác nhận (`support_tier`):
- A, bộ ba có ở ≥ 2 bài hoặc được cả luật lẫn LLM trích: 4.182;
- B, sự kiện xử phạt/khởi tố có cơ quan cụ thể: 1.137;
- B, mẫu luật cấu trúc trong một câu: 1.940;
- C, chỉ LLM trích, một câu: 3.217.

S = (T / T_rand) / (L / L_rand), trong đó T là tỷ lệ tam giác và L là đường đi ngắn nhất trung bình; giá trị ngẫu nhiên
lấy trung bình trên các đồ thị G(n,m) cùng số node và số cạnh. Đường đi ngắn hơn và mức tụ cụm cao hơn hẳn đồ thị ngẫu
nhiên (S ≫ 1) cho thấy thành phần lớn nhất có tính chất thế giới nhỏ.

Chi tiết (top PageRank, cộng đồng lớn nhất, thành viên hạt nhân) nằm ở `derived/network_stats.json` của snapshot. Tính lại
bằng `uv run python -m vckg.kg.stats`. Các chỉ số này cũng được tính lại ngay trong Neo4j (Graph Data Science) và khớp với
bản dựng (xem mục Neo4j).

74% node chỉ có một cạnh: phần lớn công ty và người chỉ xuất hiện một lần trên báo, còn mạng sở hữu có dạng cây. Những người
giữ vai trò ở nhiều tổ chức là cầu nối chính giữa các cụm doanh nghiệp.

File đồ thị của bản này (CSV + GraphML + chỉ số, không kèm câu trích báo):
[`exports/vckg-graph-10k/`](exports/vckg-graph-10k/).

### Bản lõi

Snapshot `20261203-kg-core-v26` chỉ giữ cạnh tầng A và tầng B sự kiện: **4.875 node, 5.304 cạnh, 13 loại quan hệ**.
Bản này có 639 thành phần liên thông, lớn nhất 3.162 node. Đường đi ngắn nhất trung bình là 5,43, so với 9,15 ở đồ thị
ngẫu nhiên. Dùng khi cần tập cạnh được xác nhận chặt hơn.

### Lớp trái phiếu dựng lại (chưa dùng cho demo)

Bản dựng hiện tại có thêm bước `bonds`: dựng lại toàn bộ cạnh `ISSUED_BOND` từ câu báo. Mỗi lô trái phiếu là một node,
và chỉ giữ câu nói rõ một công ty phát hành, chào bán hoặc huy động trái phiếu, bỏ các tin mua lại, đáo hạn hay tổng thị
trường. Bộ cào riêng `python -m vckg.campaign.bond_crawl run` lấy thêm bài có URL nói về phát hành trái phiếu, theo cùng
quy tắc tuân thủ như chiến dịch chính. Snapshot `20261206-kg-full-v27` (10.596 node, 10.963 cạnh) được dựng theo cách
này nhưng chưa thay bản demo.

## Pipeline

![Pipeline VCKG](docs/pipeline.png)

```text
1. Thu thập   discover (sitemap/RSS, chấm điểm slug) -> acquire (robots.txt, ≥2,5 s/host, chỉ nguồn cleared) -> queue/raw pages
              bond_crawl: cào bổ sung bài về phát hành trái phiếu, cùng quy tắc
2. NLP        process (chunk 200 bài, 1 worker GPU) -> jobs/pipeline_worker:
              GLiNER NER -> entity linking (registry định danh) -> mẫu luật quan hệ + Qwen 3.5 9B (Ollama)
              -> kiểm tra cứng + hybrid QA (PASS / QUARANTINE / REJECT, lý do theo từng câu)
3. Gộp        graph/aggregate -> graph/preview -> entity_resolution/v2 (Global ER, có log và lý do)
4. Đồ thị     python -m vckg.kg build --er <ER v2> [--profile full|core]: một lệnh, mọi bước ghi vào cùng một
              derived/unified.sqlite, mỗi bước có bảng log riêng
              assemble    bằng chứng ER v2 + phán quyết QA từng câu (nối chính xác) -> câu đủ điều kiện -> một cạnh/bộ ba
              names       tên tổ chức đầy đủ lấy từ chính bài báo
              gate        luật chất lượng theo câu, trạng thái, support_tier (A/B/C)
              precision   luật theo cạnh: tên tổ chức chung chung, cơ quan địa phương thiếu địa danh, tên người viết tắt;
                          cạnh chỉ có LLM thiếu đầu mút trong câu hoặc là "mua lại"
              merge       gộp hiển thị: bí danh, mã CK/thương hiệu/tên pháp lý, cách viết địa danh của cơ quan,
                          người cùng họ tên (giữ dấu) ở cùng công ty; sau khi gộp, cạnh nào sai loại chủ thể/đối
                          tượng so với config/relations.yaml bị bỏ (có log)
              bonds       dựng lại ISSUED_BOND từ câu báo, một node cho mỗi lô trái phiếu
              succession  chủ tịch/TGĐ đã có người được bầu, bổ nhiệm thay -> ENDED + superseded_by
              analyse     PageRank, Louvain, k-core, thế giới nhỏ
              (tùy chọn)  kg.person_merge: gộp người theo danh sách viết tay, trên bản sao snapshot
5. Sử dụng    final_project/app: FastAPI + giao diện web (frontend/), API trang web ở /api/site/*
              chat/: trợ lý hỏi đáp GraphRAG + Qwen 3.5 9B, API ở /api/chat
              final_project/edge_eval: lấy mẫu kiểm tra phân tầng, chấm điểm
              final_project/neo4j_sync: nạp đồ thị vào Neo4j, (:KGEntity)-[:CHAIR_OF|CEO_OF|...]->(:KGEntity)
              final_project/neo4j_gds: PageRank, WCC, Louvain, k-core, betweenness chạy trong Neo4j
              kg/export: xuất CSV + GraphML + chỉ số cho exports/
```

Quy tắc chính (chi tiết trong `config/relations.yaml`):

- Mỗi cạnh `(subject, predicate, object)` là duy nhất và có nhiều bản ghi bằng chứng.
- Người chỉ được gộp giữa các bài khi cùng họ tên đầy đủ, giữ nguyên dấu (Thiện ≠ Thiền), và cùng tổ chức hoặc tổ chức
  liên quan trực tiếp. Các trường hợp viết tắt hay viết sai tên chỉ gộp theo danh sách viết tay có ghi lý do.
- Không gộp hai công ty khác mã chứng khoán.
- Trạng thái: FACT, HISTORICAL, ENDED, PLANNED, ALLEGED. DENIED không bao giờ tạo cạnh. "Khởi tố" ≠ "kết tội".
- LLM chỉ làm chặt thêm: quote phải nằm trong câu nguồn, độ tự tin LLM không lưu như xác suất.
- Registry từ cổng tài chính, `config/identity_aliases.yaml` và `config/person_merges.yaml` chỉ dùng để định danh,
  không sinh cạnh.

## Ứng dụng web

Ứng dụng chọn hướng **chân dung toàn cảnh của một node**, kèm tra quan hệ nhiều bước và trợ lý hỏi đáp. Điều hướng bằng
`#/…`, ví dụ `/#/e/org:vingroup`.

- **Trang chủ**:
  - dải tin doanh nghiệp mới (bổ nhiệm, giao dịch, xử phạt… theo ngày bài báo);
  - ô tìm theo tên hoặc mã cổ phiếu, sơ đồ cơ cấu mẫu, vài con số tổng quan;
  - **mối nối đáng chú ý của các doanh nghiệp lớn**: đối tác ở mảng khác, không có bên liên hệ chung;
  - danh bạ theo lĩnh vực và ô tra quan hệ hai bên.
- **Hồ sơ** doanh nghiệp, ngân hàng, cơ quan hoặc cá nhân (`#/e/<node_id>`):
  - sơ đồ cơ cấu: cổ đông và công ty mẹ ở trên, công ty con ở dưới, lãnh đạo bên trái, đối tác, giao dịch và pháp lý
    bên phải; nét đứt là quan hệ đã kết thúc. Bấm một bên để xem bằng chứng, bấm đúp để chuyển sang hồ sơ của bên đó;
  - tóm tắt bằng lời, bảng theo nhóm quan hệ với trạng thái (đương nhiệm, đã thôi kèm người được bầu thay, dự kiến),
    dòng thời gian, câu trích dẫn kèm nguồn, ngày bài và liên kết bài gốc;
  - **vị trí trong mạng**: hạng PageRank, lõi k-core, cộng đồng và số thực thể chạm tới trong 2 bước;
  - **điểm nhấn quan hệ**: các mảng ngành xoay quanh thực thể (`config/sectors.yaml`) và những quan hệ vượt ra ngoài vòng
    quen thuộc. Đó là đối tác không có bên liên hệ chung, nếu bỏ quan hệ trực tiếp thì phải đi vòng rất xa.
  - Dữ liệu sai lệch, ví dụ hai chủ tịch cùng "đương nhiệm", được hiện đúng như trong đồ thị.
- **Tra quan hệ** (`#/quan-he?a=<node_id>&b=<node_id>`):
  - các chuỗi quan hệ ngắn nhất (tối đa 5 bước) giữa hai bên, vẽ từng bước kèm câu bằng chứng;
  - trung gian hay gặp và bên liên hệ trực tiếp với cả hai;
  - tùy chọn bỏ qua cơ quan nhà nước (tránh nối hai công ty chỉ vì cùng bị một cơ quan xử phạt) và chỉ lấy quan hệ hiện hành.
- **Toàn cảnh mạng** (`#/mang`):
  - chỉ số mạng giải thích bằng lời: khoảng cách trung bình so với mạng ngẫu nhiên, phân bố số bước giữa hai thực thể,
    tỷ lệ tam giác, chỉ số S, hạt nhân k-core;
  - số quan hệ theo loại;
  - **xếp hạng ảnh hưởng**: doanh nghiệp và cơ quan theo PageRank; doanh nhân theo số quan hệ, vì quan hệ của cá nhân chủ
    yếu đi ra nên PageRank không phản ánh đúng;
  - các cộng đồng, bấm để xem bên trong bằng WebGL (bố cục tính trước nên lần nào cũng giống nhau);
  - **quan hệ đáng chú ý**: cầu nối giữa hai cụm, người giữ ghế ở các cụm không liên hệ, hai tổ chức gắn với nhau nhiều
    mặt (`GET /api/special?kind=bridge|interlock|multiplex`).
- **Trợ lý** (`#/tro-ly`): chatbot hỏi đáp trên đồ thị (`src/vckg/chat`, mô tả ở `docs/chatbot-plan.md`).
  - Quy trình: lọc câu lạ hoặc ngoài phạm vi -> xác định loại câu hỏi và thực thể (tên mơ hồ thì hỏi lại bằng nút chọn)
    -> truy xuất trên đồ thị -> tối đa 14 dữ kiện đánh số -> Qwen 3.5 9B viết câu trả lời -> kiểm tra trích dẫn.
  - Các kiểu truy xuất: lân cận một bước, đường ngắn nhất tối đa 4 bước, câu hỏi chuỗi hai bước (ví dụ "Chủ tịch của
    công ty con của Masan là ai?"), đếm, so sánh, xếp hạng.
  - Nếu câu trả lời của mô hình không qua kiểm tra, hoặc không có Ollama, câu trả lời được dựng bằng code từ chính các
    dữ kiện đó.
  - Trả lời dần từng chữ, mỗi ý đánh số nguồn. Cột bên phải hiện thẻ nguồn và sơ đồ nhỏ của các quan hệ được dẫn.
  - Hội thoại được lưu trong trình duyệt.

API của trang web nằm ở `/api/site/*` (`home`, `search`, `entity/<node_id>`, `edges`, `network`) và `/api/chat`. Các
API cũ (`/api/relation`, `/api/graph/*`, `/api/ask`, `/api/summary`) vẫn giữ, liên kết chia sẻ dạng cũ
(`/?view=relation&a=…&b=…`, `/?view=ask&q=…`) tự chuyển sang trang tương ứng. Mã giao diện ở `frontend/` (`main.js` và
`src/`), bản build sẵn ở `src/vckg/final_project/static/app.js` (build lại: `npm ci --prefix frontend` rồi
`npm run build --prefix frontend`).

## Chạy bản demo (không cần GPU, crawler hay dữ liệu thô)

Dữ liệu đồ thị (có trích đoạn báo) không nằm trên GitHub mà ở ZIP riêng do nhóm chia sẻ:

| Bản | File | Dung lượng | SHA-256 |
|---|---|---:|---|
| 10k (chính) | `vckg-demo-20261209-kg-full-v26p.zip` | ≈ 21 MB | `8642705e807badab212262d71219b9fa2dc301519a8ab61466dfb208aca53e40` |

Cần Windows PowerShell, Git, Python 3.11 (`py -3.11`) và Internet để cài vài thư viện.

```powershell
git clone https://github.com/Ngoc-1809/VietnamCorporateGraph.git
cd .\VietnamCorporateGraph
.\scripts\install-shared-demo.ps1 -Archive "D:\Downloads\vckg-demo-20261209-kg-full-v26p.zip"
.\scripts\start-shared-demo.ps1        # http://127.0.0.1:8765/  (-Port 8766 nếu cổng bận)
```

`install-shared-demo.ps1` tạo `.venv`, kiểm SHA-256 và `integrity_check` của từng SQLite, rồi trỏ `ACTIVE.txt` tới bản
giải nén. `http://127.0.0.1:8765/api/health` phải trả `ok: true`. Nếu PowerShell chặn script:
`Set-ExecutionPolicy -Scope Process Bypass`. Bản demo chạy không cần Neo4j và Ollama. Khi đó trợ lý trả lời bằng câu dựng
từ dữ kiện của đồ thị, vẫn có nguồn và sơ đồ.

## Chạy trên máy xử lý dữ liệu

Thiết kế cho Windows, root cố định `T:\VietnamCorporateGraph`; venv, model, cache và dữ liệu đều nằm dưới root.

```powershell
cd T:\VietnamCorporateGraph
. .\scripts\enter-project.ps1          # bắt buộc trước mọi lệnh python/uv/ollama
.\scripts\verify-storage.ps1
.\scripts\setup-env.ps1                # lần đầu
uv run pytest                          # 587 test offline (integration test được bỏ qua khi thiếu dịch vụ)
uv run ruff check

.\scripts\start-final-project.ps1              # mở đồ thị theo ACTIVE.txt (kèm nạp Neo4j; -NoNeo4j để bỏ qua)
.\scripts\rebuild-final-project.ps1 -Neo4j     # dựng lại bước 3-4 từ dữ liệu campaign có sẵn, nạp Neo4j, chạy GDS
.\scripts\rebuild-final-project.ps1 -Core      # bản lõi
.\scripts\export-shared-demo.ps1               # đóng gói ZIP demo từ ACTIVE.txt vào dist/

# gộp người viết tay trên bản sao (cách tạo bản chính v26p từ v26)
uv run python -m vckg.kg.person_merge data\final_project\20261203-kg-full-v26 --name 20261209-kg-full-v26p
```

Trợ lý cần Ollama chạy từ `runtime\ollama` với model `qwen3.5:9b`. Không có Ollama thì trợ lý vẫn trả lời bằng câu dựng
từ dữ kiện.

### Neo4j

Đồ thị được lưu trong Neo4j Community (`runtime\neo4j`, chỉ nghe 127.0.0.1) dưới dạng `(:KGEntity)` và 13 kiểu quan hệ
(`CHAIR_OF`, `OWNS_SHARES_IN`, ...). Node mang sẵn `pagerank`, `community`, `core_number`, `degree`; quan hệ mang
`factual_status`, `support_tier`, số câu/bài bằng chứng và URL bài nguồn.

```powershell
.\scripts\start-neo4j.ps1
uv run python -m vckg.final_project.neo4j_sync                          # nạp snapshot trong ACTIVE.txt
uv run python -m vckg.final_project.neo4j_sync --snapshot <thư mục>     # hoặc một snapshot cụ thể
uv run python -m vckg.final_project.neo4j_sync --gds                    # nạp rồi chạy thuật toán ngay trong Neo4j
```

Thuật toán mạng chạy trực tiếp trong Neo4j bằng Graph Data Science (bản Community đi kèm Neo4j, plugin trong
`runtime\neo4j\plugins`): PageRank, thành phần liên thông (WCC), Louvain, k-core và betweenness. Kết quả ghi lại vào node
dưới dạng `gds_pagerank`, `gds_component`, `gds_community`, `gds_core`, `gds_betweenness`.

Lệnh `--gds` đồng thời đối chiếu với kết quả NetworkX của bản dựng và ghi `derived/neo4j_gds.json`:
- PageRank: tương quan hạng Spearman ≈ 1,0;
- thành phần liên thông và k-core: trùng hoàn toàn;
- Louvain: số cộng đồng gần bằng. Louvain phụ thuộc thứ tự duyệt nên hai cài đặt không bao giờ trùng hẳn, chỉ số ARI
  khoảng 0,84.

Nạp lại cùng một snapshot sẽ thay thế bản đã nạp trước đó.

Truy vấn mẫu nằm ở [`docs/neo4j_queries.cypher`](docs/neo4j_queries.cypher): thống kê quan hệ, top PageRank, hạt nhân
k-core, cộng đồng, chân dung node, đường đi multi-hop, người giữ nhiều ghế, cơ quan xử phạt, và các bước GDS viết bằng
Cypher, kể cả đường ngắn nhất có trọng số Dijkstra. Mở Neo4j Browser tại `http://127.0.0.1:7474` hoặc chạy bằng
`cypher-shell`.

### Chiến dịch thu thập và các việc chạy lâu

- Chiến dịch thu thập/NLP chỉ chạy khi chủ động muốn cào thêm; cần GPU và Ollama `qwen3.5:9b` từ `runtime\ollama`. Các
  lệnh: `start-campaign.ps1 [-Resume]`, `status-campaign.ps1`, `monitor-campaign.ps1`, `stop-campaign.ps1`.
- Cào bổ sung bài trái phiếu: `uv run python -m vckg.campaign.bond_crawl run [--max-new 600]`.
- Việc chạy lâu dùng `scripts\run-job.ps1` (tách khỏi terminal, log ở `logs\jobs`).
- Global ER riêng: `scripts\er-v2.ps1`.
- Neo4j: `start-neo4j.ps1`, `verify-neo4j.ps1`, `stop-neo4j.ps1`.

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
config/        relations.yaml (mẫu quan hệ, chính sách trạng thái/endpoint), crawl_compliance.yaml,
               identity_aliases.yaml, person_merges.yaml (gộp người viết tay), sectors.yaml (mảng ngành cho hồ sơ)
docs/          sơ đồ pipeline, hướng dẫn chấm cạnh, mô tả trợ lý, truy vấn Cypher mẫu
frontend/      mã nguồn giao diện web (trang chủ, hồ sơ, tra quan hệ, toàn cảnh mạng, trợ lý)
scripts/       PowerShell: môi trường, campaign, dựng đồ thị, demo, Neo4j
src/vckg/
  campaign/            discover, acquire, process, supervisor, queue, bond_crawl
  crawlers/, preprocessing/, storage/   thu thập, chuẩn hóa văn bản, SQLite/JSONL
  ner/, entity_linking/, relation_extraction/, validation/   NLP, liên kết thực thể, trích quan hệ, QA
  jobs/                pipeline_worker (xử lý từng chunk có checkpoint)
  graph/               aggregate, preview, neo4j_validated, projection
  entity_resolution/   Global ER v2
  kg/                  dựng đồ thị: pipeline (lệnh build), assemble, names, gate, precision, merge, bonds, bond_text,
                       succession, stats, export, person_merge; rules / name_rules / role_rules / generic_repair
                       (luật thuần), schema
  chat/                trợ lý hỏi đáp: guard, understand, resolve, answer, llm, session, api
  final_project/       ứng dụng: app, site_api (API trang web), highlights (điểm nhấn quan hệ), graph_rag, news_tape,
                       graph_view, relation_paths, special_relations, share, neo4j_sync, neo4j_gds, edge_eval, static/
tests/         unit test offline (integration test đánh dấu @pytest.mark.integration)
exports/       vckg-graph-10k/ (nodes.csv, edges.csv, graph.graphml, metrics.json, network_stats.json)
reports/       tóm tắt chiến dịch thu thập
```

Các module thử nghiệm và báo cáo của các giai đoạn trước đã được dọn khỏi nhánh chính; có thể xem lại trong lịch sử commit.

## Hạn chế

- Trạng thái sự kiện là phần khó nhất: dễ nhầm "đã kết thúc" khi bài chỉ nói giảm tỷ lệ sở hữu, hay "dự kiến" khi chỉ phần
  tăng thêm là kế hoạch.
- Đồ thị thưa (≈ 1,05 cạnh/node): đa số thực thể chỉ xuất hiện một lần. Nhiều công ty chưa niêm yết không có trong nguồn
  định danh nên chỉ có định danh từ bài báo.
- Người cùng tên ở các tổ chức không liên quan được giữ riêng, để tránh tạo quan hệ giả. Tên viết tắt hoặc viết sai chỉ được
  gộp khi đã kiểm tay.
- Một số hồ sơ còn mâu thuẫn, ví dụ nhiều người cùng được ghi là chủ tịch đương nhiệm vì các bài báo ở các thời điểm khác
  nhau chưa được nối thành quan hệ kế nhiệm.
