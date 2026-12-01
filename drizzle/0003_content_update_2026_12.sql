-- Content update, December 2026: experience titles, PhD thesis link, PathFold replaces QUASIM, project status.
UPDATE `experience` SET `role` = 'Researcher (AI)', `end_date` = '2025' WHERE `role` = 'Research Scientist (AI)' AND `organization` LIKE '%DFKI%';
--> statement-breakpoint
UPDATE `experience` SET `sort_order` = `sort_order` + 1 WHERE NOT EXISTS (SELECT 1 FROM `experience` WHERE `role` = 'Senior Researcher (AI)');
--> statement-breakpoint
INSERT INTO `experience` (`role`, `organization`, `organization_url`, `location`, `start_date`, `end_date`, `sort_order`)
SELECT 'Senior Researcher (AI)', `organization`, `organization_url`, `location`, '2026', NULL, 1 FROM `experience`
WHERE `role` = 'Researcher (AI)' AND `organization` LIKE '%DFKI%' AND NOT EXISTS (SELECT 1 FROM `experience` WHERE `role` = 'Senior Researcher (AI)') LIMIT 1;
--> statement-breakpoint
UPDATE `education` SET `thesis` = COALESCE(NULLIF(`thesis`, ''), 'Anomaly Detection in Longitudinal Clinical Profile'), `thesis_url` = 'https://publikationen.sulb.uni-saarland.de/handle/20.500.11880/40959?locale=en' WHERE `degree` LIKE 'PhD%' AND (`thesis_url` IS NULL OR `thesis_url` = '');
--> statement-breakpoint
UPDATE `publications` SET `paper_url` = 'https://publikationen.sulb.uni-saarland.de/handle/20.500.11880/40959?locale=en' WHERE `title` = 'Anomaly Detection in Longitudinal Clinical Profile' AND `paper_url` IS NULL AND `pdf_url` IS NULL;
--> statement-breakpoint
DELETE FROM `projects` WHERE `slug` = 'quasim';
--> statement-breakpoint
INSERT INTO `projects` (`slug`, `title`, `category`, `summary`, `content_markdown`, `url`, `partners`, `start_year`, `status`, `featured`, `published`, `sort_order`)
SELECT 'pathfold', 'PathFold', 'Healthcare', 'PathFold is a generative AI framework that learns and predicts how proteins fold and misfold over time, directly from their amino acid sequence. Protein misfolding is the kinetic failure behind Alzheimer''s, Parkinson''s and related proteinopathies, yet structure predictors return a single end-point structure and molecular dynamics simulations cannot reach the timescales on which folding and misfolding happen. PathFold models folding as a kinetically ordered sequence of structural transitions. It combines three components: PathFold-P, a transformer-based generative model that predicts coarse-grained folding trajectories from amino acid sequences; PathFold-M, a probabilistic model that predicts residue-resolved misfolding and aggregation risk with calibrated uncertainty; and the PathFold-Toolbox with DynBench, an open-source software suite and a standardised benchmark for sequence-to-trajectory models. The aim is earlier molecular diagnosis of neurodegenerative diseases.', '', 'https://pathfold.de/', 'Saarland University (coordinator), DFKI and DZNE (associated partners). Funded by the German Federal Ministry of Research, Technology and Space (BMFTR) under the Zukunft eHealth funding guideline.', '2026', 'Ongoing', 1, 1, 2
WHERE NOT EXISTS (SELECT 1 FROM `projects` WHERE `slug` = 'pathfold');
--> statement-breakpoint
UPDATE `projects` SET `status` = 'Completed' WHERE `slug` IN ('3s-project', 'epopredict', 'marvin');
--> statement-breakpoint
UPDATE `projects` SET `status` = 'Ongoing' WHERE `slug` IN ('health-ai', 'pathfold');
--> statement-breakpoint
UPDATE `projects` SET `sort_order` = CASE `slug` WHEN 'health-ai' THEN 1 WHEN 'pathfold' THEN 2 WHEN '3s-project' THEN 3 WHEN 'epopredict' THEN 4 WHEN 'marvin' THEN 5 ELSE `sort_order` END WHERE `slug` IN ('health-ai', 'pathfold', '3s-project', 'epopredict', 'marvin');
