CREATE TABLE `reviewing` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`year` integer NOT NULL,
	`venue` text NOT NULL,
	`role` text DEFAULT 'Reviewer' NOT NULL,
	`url` text,
	`sort_order` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
ALTER TABLE `publications` ADD `project_slug` text;
--> statement-breakpoint
INSERT INTO `reviewing` (`year`, `venue`, `role`, `sort_order`) VALUES
	(2026, 'ICML', 'Reviewer', 1),
	(2026, 'NeurIPS', 'Reviewer', 2),
	(2026, 'ICLR', 'Reviewer', 3),
	(2026, 'AAAI', 'Reviewer', 4),
	(2026, 'IJCAI', 'Reviewer', 5),
	(2025, 'ICML', 'Reviewer', 1),
	(2025, 'NeurIPS', 'Reviewer', 2),
	(2025, 'AAAI', 'Reviewer', 3),
	(2025, 'IJCAI', 'Reviewer', 4),
	(2025, 'Data & Knowledge Engineering Journal', 'Reviewer', 5),
	(2024, 'AAAI', 'Reviewer', 1),
	(2024, 'IJCAI', 'Reviewer', 2),
	(2024, 'Data & Knowledge Engineering Journal', 'Reviewer', 3),
	(2023, 'IEEE ICDH', 'Reviewer', 1);
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = '3s-project' WHERE `project_slug` IS NULL AND `title` LIKE 'Detection of Sample Swapping in Anti-doping Investigations%';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = '3s-project' WHERE `project_slug` IS NULL AND `title` LIKE 'SACNN: Self Attention-based Convolutional Neural Network%';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = '3s-project' WHERE `project_slug` IS NULL AND `title` LIKE 'Data Analytics for Uncovering Fraudulent Behaviour in Elite Sports%';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = '3s-project' WHERE `project_slug` IS NULL AND `title` LIKE 'Analysing the Unseen: Leveraging Data Analytics%';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = '3s-project' WHERE `project_slug` IS NULL AND `title` LIKE 'Modelling Metabolism Pathways using Graph Representation Learning%';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = 'epopredict' WHERE `project_slug` IS NULL AND `title` LIKE 'Detection of Erythropoietin in Blood%';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = 'marvin' WHERE `project_slug` IS NULL AND `title` LIKE 'Incorporating Metabolic Information into LLMs%';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = 'marvin' WHERE `project_slug` IS NULL AND `title` LIKE 'Generative AI in Anti-Doping Analysis in Sports%';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = 'health-ai' WHERE `project_slug` IS NULL AND `title` LIKE 'SNOOP Method: Faithfulness of Text Summarizations%';
