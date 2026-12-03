-- About statement reworded and facts trimmed; Agentic AI added to the methods; methods ordered to match the statement.
UPDATE `profile` SET `about_markdown` = 'My research interest lies in the development of **foundation models**, **agentic AI** and **anomaly detection** methods, with applications in **protein folding** and **neurodegenerative disease**.

- **Education** PhD in Computer Science, Saarland University
- **Research** More than seven years of experience, with first-author papers at ICML, NeurIPS, AAAI and IJCAI
- **Funding** Principal applicant and lead of the BMFTR-funded PathFold project, with Saarland University and DZNE' WHERE `about_markdown` LIKE 'I pre-train **foundation models**%';
--> statement-breakpoint
INSERT INTO `research_areas` (`title`, `description`, `icon`, `sort_order`, `kind`) SELECT 'Agentic AI', 'Language-model agents that reason, call tools and verify their results.', 'sparkles', 2, 'method' WHERE NOT EXISTS (SELECT 1 FROM `research_areas` WHERE `title` = 'Agentic AI');
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 1 WHERE `title` = 'Foundation Models';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 2 WHERE `title` = 'Agentic AI';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 3 WHERE `title` = 'Anomaly Detection';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 4 WHERE `title` = 'Pre-training';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 5 WHERE `title` = 'Machine Learning';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 6 WHERE `title` = 'Protein Folding';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 7 WHERE `title` = 'Neurodegenerative Disease';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 8 WHERE `title` = 'Sports Doping';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 9 WHERE `title` = 'Healthcare';
