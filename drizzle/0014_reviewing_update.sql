-- Reviewing record replaced with the list supplied by the site owner.
DELETE FROM `reviewing`;
--> statement-breakpoint
INSERT INTO `reviewing` (`year`, `venue`, `role`, `sort_order`) VALUES
  (2027, 'ICLR', 'Reviewer', 1), (2027, 'AAAI', 'Reviewer', 2), (2027, 'Data & Knowledge Engineering', 'Reviewer', 3),
  (2026, 'ICML', 'Reviewer', 1), (2026, 'NeurIPS', 'Reviewer', 2), (2026, 'IJCAI', 'Reviewer', 3),
  (2025, 'AAAI', 'Reviewer', 1), (2025, 'Data & Knowledge Engineering', 'Reviewer', 2),
  (2024, 'IJCAI', 'Reviewer', 1), (2024, 'Data & Knowledge Engineering', 'Reviewer', 2),
  (2023, 'IEEE ICDH', 'Reviewer', 1);
