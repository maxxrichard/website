-- Research directions renamed, merged and reordered; About statement and About page intro reworded.
UPDATE `profile` SET `about_markdown` = 'My research focuses on **Machine Learning**, **Foundation Models** and **Agentic Framework**, with applications in *Protein Folding* and *Healthcare*.

- **Education** PhD in Computer Science, Saarland University
- **Research** More than seven years of experience, with publications at ICML, NeurIPS, AAAI, IJCAI, IEEE and Nature
- **Funding** Principal applicant and lead of the BMFTR-funded PathFold project, with Saarland University and DZNE' WHERE `about_markdown` LIKE 'My research %';
--> statement-breakpoint
UPDATE `profile` SET `about_page_markdown` = 'I am a Senior Researcher (AI) at the German Research Center for Artificial Intelligence (DFKI). My research focuses on **Machine Learning**, **Foundation Models** and **Agentic Framework**, with applications in **Protein Folding** and **Healthcare**.' WHERE `about_page_markdown` LIKE '## Background%';
--> statement-breakpoint
UPDATE `research_areas` SET `title` = 'Agentic Framework', `icon` = 'network' WHERE `title` = 'Agentic AI';
--> statement-breakpoint
UPDATE `research_areas` SET `title` = 'LLM Pre-training', `icon` = 'book' WHERE `title` = 'Pre-training';
--> statement-breakpoint
DELETE FROM `research_areas` WHERE `title` = 'Neurodegenerative Disease';
--> statement-breakpoint
UPDATE `research_areas` SET `description` = 'Medical language models and the early detection of neurodegenerative diseases such as Alzheimer''s, from longitudinal clinical data.', `url` = '/research/health-ai', `icon` = 'medkit' WHERE `title` = 'Healthcare';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 1 WHERE `title` = 'Machine Learning';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 2 WHERE `title` = 'Foundation Models';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 3 WHERE `title` = 'Agentic Framework';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 4 WHERE `title` = 'LLM Pre-training';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 5 WHERE `title` = 'Anomaly Detection';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 6 WHERE `title` = 'Protein Folding';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 7 WHERE `title` = 'Healthcare';
--> statement-breakpoint
UPDATE `research_areas` SET `sort_order` = 8 WHERE `title` = 'Sports Doping';
