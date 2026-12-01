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

// ---------------------------------------------------------------------------------------------------------------
// Thuật toán chạy ngay trong Neo4j (Graph Data Science 2026.10, bản Community đi kèm Neo4j).
// Chạy toàn bộ và ghi thuộc tính gds_*: uv run python -m vckg.final_project.neo4j_sync --gds
// Dưới đây là các bước đó viết bằng Cypher để chạy tay trong Neo4j Browser.

// 9. Chiếu đồ thị vô hướng của một snapshot vào bộ nhớ GDS (mỗi cặp node một cạnh)
MATCH (a:KGEntity {snapshot_id:$snapshot})
OPTIONAL MATCH (a)-[r]-(b:KGEntity {snapshot_id:$snapshot}) WHERE r.snapshot_id = $snapshot AND elementId(a) < elementId(b)
WITH DISTINCT a, b
RETURN gds.graph.project('vckg-undirected', a, b, {}, {undirectedRelationshipTypes: ['*']}).nodeCount AS nodes;

// 10. Louvain: cộng đồng và modularity (stream, không ghi)
CALL gds.louvain.stream('vckg-undirected', {concurrency: 1}) YIELD nodeId, communityId
WITH communityId, collect(gds.util.asNode(nodeId).name) AS members
RETURN communityId, size(members) AS size, members[..8] AS sample ORDER BY size DESC LIMIT 10;

// 11. Betweenness: những node nằm trên nhiều đường ngắn nhất nhất (người/tổ chức môi giới)
CALL gds.betweenness.stream('vckg-undirected') YIELD nodeId, score
RETURN gds.util.asNode(nodeId).name AS name, gds.util.asNode(nodeId).entity_type AS type, round(score) AS betweenness
ORDER BY betweenness DESC LIMIT 15;

// 12. So sánh PageRank tính trong Neo4j (gds_pagerank) với PageRank của bản dựng (pagerank)
MATCH (n:KGEntity {snapshot_id:$snapshot}) WHERE n.gds_pagerank IS NOT NULL
RETURN n.name, n.pagerank, n.gds_pagerank, n.gds_community, n.gds_core ORDER BY n.gds_pagerank DESC LIMIT 15;

// 13. Đường ngắn nhất có trọng số: đi qua cạnh nhiều nguồn rẻ hơn (chi phí = 1 / số bài báo)
MATCH (a:KGEntity {snapshot_id:$snapshot})-[r]->(b:KGEntity {snapshot_id:$snapshot}) WHERE r.snapshot_id = $snapshot
WITH a, b, min(1.0 / r.article_count) AS cost
RETURN gds.graph.project('vckg-weighted', a, b, {relationshipProperties: {cost: cost}},
                         {undirectedRelationshipTypes: ['*']}).relationshipCount AS relationships;
MATCH (s:KGEntity {snapshot_id:$snapshot, name:'Vingroup'}), (t:KGEntity {snapshot_id:$snapshot, name:'VPBank'})
CALL gds.shortestPath.dijkstra.stream('vckg-weighted', {sourceNode: s, targetNode: t, relationshipWeightProperty: 'cost'})
YIELD totalCost, nodeIds
RETURN totalCost, [x IN nodeIds | gds.util.asNode(x).name] AS path;

// 14. Giải phóng bộ nhớ GDS
CALL gds.graph.drop('vckg-undirected', false) YIELD graphName RETURN graphName;
CALL gds.graph.drop('vckg-weighted', false) YIELD graphName RETURN graphName;
