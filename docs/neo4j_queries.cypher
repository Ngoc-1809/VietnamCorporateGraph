// Truy vấn mẫu trên đồ thị 10k trong Neo4j (nạp bằng: uv run python -m vckg.final_project.neo4j_sync)
// Node: (:KGEntity {name, entity_type, pagerank, community, core_number, degree})
// Quan hệ: 13 kiểu (CHAIR_OF, CEO_OF, OWNS_SHARES_IN, ...) có factual_status, support_tier, source_urls.
:param snapshot => '20261129-wave2-all-pf1-merge21-unified';

// 1. Thống kê theo loại quan hệ
MATCH (:KGEntity {snapshot_id:$snapshot})-[r]->(:KGEntity)
RETURN type(r) AS relation, count(*) AS edges ORDER BY edges DESC;

// 2. 15 thực thể có PageRank cao nhất
MATCH (n:KGEntity {snapshot_id:$snapshot})
RETURN n.name, n.entity_type, n.degree, round(n.pagerank * 1e4) / 1e4 AS pagerank, n.community
ORDER BY n.pagerank DESC LIMIT 15;

// 3. Hạt nhân của mạng: các node thuộc k-core lớn nhất
MATCH (n:KGEntity {snapshot_id:$snapshot})
WITH max(n.core_number) AS k
MATCH (m:KGEntity {snapshot_id:$snapshot, core_number:k})
RETURN k, m.name, m.entity_type, m.degree ORDER BY m.degree DESC;

// 4. Mười cộng đồng Louvain lớn nhất và thành viên tiêu biểu
MATCH (n:KGEntity {snapshot_id:$snapshot})
WITH n.community AS community, n ORDER BY n.pagerank DESC
WITH community, count(n) AS size, collect(n.name)[0..5] AS top_members
RETURN community, size, top_members ORDER BY size DESC LIMIT 10;

// 5. Chân dung một node: mọi quan hệ trực tiếp kèm trạng thái và nguồn
MATCH (n:KGEntity {snapshot_id:$snapshot, name:'Vingroup'})-[r]-(m:KGEntity)
RETURN type(r) AS relation, startNode(r) = n AS outgoing, m.name, r.factual_status, r.source_urls[0] AS source
ORDER BY relation LIMIT 50;

// 6. Multi-hop: đường liên hệ ngắn nhất (tối đa 4 bước) giữa hai thực thể
MATCH (a:KGEntity {snapshot_id:$snapshot, name:'Vingroup'}), (b:KGEntity {snapshot_id:$snapshot, name:'TCB'})
MATCH p = shortestPath((a)-[*..4]-(b))
WHERE none(x IN nodes(p) WHERE x.entity_type IN ['GOVERNMENT_AGENCY', 'REGULATOR'])  // bỏ đường đi qua cơ quan xử phạt
RETURN [x IN nodes(p) | x.name] AS route, [r IN relationships(p) | type(r)] AS relations;

// 7. Người giữ vai trò lãnh đạo ở từ 2 tổ chức trở lên (cầu nối giữa các doanh nghiệp)
MATCH (p:KGEntity {snapshot_id:$snapshot, entity_type:'PERSON'})-[r:CHAIR_OF|CEO_OF|BOARD_MEMBER_OF]->(o:KGEntity)
WITH p, collect(DISTINCT o.name) AS orgs WHERE size(orgs) >= 2
RETURN p.name, size(orgs) AS organisations, orgs ORDER BY organisations DESC LIMIT 20;

// 8. Doanh nghiệp bị xử phạt và cơ quan xử phạt
MATCH (c:KGEntity {snapshot_id:$snapshot})-[r:SANCTIONED_BY]->(a:KGEntity)
RETURN a.name AS authority, count(c) AS sanctioned ORDER BY sanctioned DESC LIMIT 10;
