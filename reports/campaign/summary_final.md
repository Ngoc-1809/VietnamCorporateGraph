# Campaign summary final (2026-11-19T12:51:33+07:00)

No gold labels exist: PASS/QUARANTINE counts are rule outcomes, NOT precision/recall/F1.

- articles: discovered 49810, downloaded 30380, parsed 30000, processed 29835, deferred 0, failed 165, backlog 0
- by publisher: {'cafef': 15218, 'vietstock': 14782}; by topic: {'appointment': 1636, 'board': 4655, 'bond': 1740, 'credit': 1137, 'jv_partnership': 744, 'mna': 1830, 'none': 4780, 'prosecution': 5874, 'sanction': 2629, 'shareholding': 3685, 'subsidiary': 1290}
- chunk totals: {'mentions': 1351352, 'rule_candidates': 10147, 'llm_candidates': 42511, 'qa_pass': 3019, 'qa_quarantine': 33217, 'qa_reject': 414, 'entities_in_candidates': 41404, 'candidates_unique': 36650, 'chunks': 156}
- graph: nodes(validated) 2816, nodes(all) 24382, edges by tier {'LEGACY_OFFICIAL': 44, 'QA_PASS': 2356, 'QUARANTINE': 31152, 'REJECT': 405, 'LEGACY_CANDIDATE': 31}, relation types 13, components {'legacy_official': {'components': 33, 'largest': 4, 'nodes': 74}, 'qa_pass': {'components': 705, 'largest': 811, 'nodes': 2775}, 'validated_union(legacy_official+qa_pass)': {'components': 716, 'largest': 819, 'nodes': 2816}, 'all_tiers': {'components': 2368, 'largest': 18183, 'nodes': 24382}}, collisions 2855
- new edges per 1000 processed articles: {'QA_PASS': 101.0, 'QUARANTINE': 1113.4, 'REJECT': 13.9, 'all_tiers': 1228.2}
- Qwen live calls 69739/90000; speed 17.7 art/min; ETA 0.0 h; disk {'free_gb': 238.6, 'campaign_gb': 1.65}
- acquire: {'state': 'COMPLETED', 'pid': 25604, 'alive': False, 'heartbeat_age_s': 1502575.792481, 'acquired_new': 30000, 'counters': {'fetched': 13983, 'stored_new': 13782, 'failed': 5, 'robots': 0, 'rejected': 19, 'duplicates': 182, 'retries': 8}, 'http_spacing_ok': True, 'last_error': None, 'shortfall': 0, 'exhausted_sources': []}
- process: {'state': 'INCOMPLETE', 'pid': 28444, 'alive': False, 'heartbeat_age_s': 25.792481, 'chunk': None, 'stage': None, 'articles_per_min': 17.7, 'eta_hours': 0.0, 'qwen_used': 69739, 'qwen_budget': 90000, 'last_error': None, 'stop_reason': None}
- neo4j blocker: None
## FINAL STATE: INCOMPLETE
- reason: 165 articles failed
- acquisition reached 30000 or was stopped
- Compliance: only sources cleared in config/crawl_compliance.yaml (CafeF, Vietstock); VnEconomy and Bao Dau tu are excluded (written-consent clauses).
- Exports: data/aggregate/export (graph_validated.graphml, graph_all_tiers.graphml, nodes/edges/evidence/collisions CSV), SQLite data/aggregate/staging_graph.sqlite
- Neo4j: validated layer only (QA_PASS); QUARANTINE/REJECT stay in the SQLite/CSV exports. Blocker: None