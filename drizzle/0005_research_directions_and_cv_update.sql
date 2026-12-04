ALTER TABLE `research_areas` ADD `kind` text DEFAULT 'method' NOT NULL;--> statement-breakpoint
ALTER TABLE `research_areas` ADD `url` text;
--> statement-breakpoint
UPDATE `profile` SET `about_markdown` = 'I am a Senior Researcher at the German Research Center for Artificial Intelligence (DFKI), where I work on **pre-training foundation models** and on **anomaly detection** in longitudinal data. I hold a PhD in Computer Science from Saarland University and an MSc in Physics from the University of Bonn, and have more than seven years of research experience, with first-author papers at ICML, NeurIPS, AAAI and IJCAI.

My work connects machine learning with questions in the life sciences and in sport: how proteins **fold and misfold**, how **neurodegenerative diseases** such as Alzheimer''s can be detected early, and how **doping** can be uncovered from athletes'' biological profiles. I lead the BMFTR-funded **PathFold** project together with Saarland University and the German Center for Neurodegenerative Diseases (DZNE).', `about_page_markdown` = 'I am a Senior Researcher at the German Research Center for Artificial Intelligence (DFKI) in Saarbrücken, working on large language model pre-training. I hold a PhD in Computer Science (Dr.-Ing.) from Saarland University and an MSc in Physics from the University of Bonn. Before turning to computer science I worked in experimental particle physics at CERN, in the ATLAS Collaboration.

My research is about **foundation models** and how they are built: data pipelines, tokenisation, **pre-training** curricula, and making models small enough to run on constrained hardware. I pre-trained and released **MedLLM**, an open medical language model at the sub-billion-parameter scale, and designed **STT-LLM**, a structural-temporal tokenizer that adapts language models to longitudinal clinical profiles (ICML 2026). A second thread is **anomaly detection** in time series and longitudinal data, the subject of my doctoral thesis.

I apply these methods where the data are hard and the stakes are real. In **anti-doping**, I built detection methods and the CASPIAN decision-support platform with the World Anti-Doping Agency, used at the Paris 2024 Olympic Games. In **healthcare**, I work on the early detection of **Alzheimer''s disease** from longitudinal multimodal data. With **PathFold**, a BMFTR-funded project I lead with Saarland University and DZNE, I study how proteins **fold and misfold** over time.

I have first-author papers at ICML, NeurIPS, AAAI and IJCAI. At Saarland University I taught graduate courses on data science, AI in companies and building LLMs, and supervised more than 40 projects and theses.';
--> statement-breakpoint
DELETE FROM `research_areas`;
--> statement-breakpoint
INSERT INTO `research_areas` (`kind`, `title`, `description`, `icon`, `url`, `sort_order`) VALUES
	('method', 'Machine Learning', 'Statistical learning, time-series modelling and explainable AI.', 'analytics', NULL, 1),
	('method', 'Foundation Models', 'Large language models and protein language models, from architecture to evaluation.', 'sparkles', NULL, 2),
	('method', 'Pre-training', 'Data pipelines, tokenisation and curriculum-scheduled pre-training at scale.', 'network', NULL, 3),
	('method', 'Anomaly Detection', 'Finding anomalies in longitudinal and structural-temporal data.', 'pulse', NULL, 4),
	('domain', 'Protein Folding', 'How proteins fold and misfold over time, predicted from their sequence.', 'flask', '/research/pathfold', 5),
	('domain', 'Neurodegenerative Disease', 'Early detection of Alzheimer''s disease from longitudinal clinical data.', 'medkit', '/research/health-ai', 6),
	('domain', 'Sports Doping', 'Detecting doping and sample swapping with the World Anti-Doping Agency.', 'fitness', '/research/3s-project', 7),
	('domain', 'Healthcare', 'Medical language models and multimodal clinical data.', 'chat', NULL, 8);
--> statement-breakpoint
INSERT INTO `news` (`date`, `title`, `body_markdown`, `category`, `url`, `published`) SELECT '2026-12-03', 'Received BMFTR Postdoc Grant for PathFold project, €0.6 Mio.', '', 'Award', 'https://pathfold.de/', 1 WHERE NOT EXISTS (SELECT 1 FROM `news` WHERE `title` LIKE '%BMFTR%');
--> statement-breakpoint
UPDATE `publications` SET `highlight` = 1 WHERE `title` LIKE 'STT-LLM:%';
--> statement-breakpoint
UPDATE `publications` SET `highlight` = 0 WHERE `title` LIKE 'SACNN:%';
--> statement-breakpoint
UPDATE `experience` SET `description` = 'LLM pre-training. Pre-trained and released MedLLM, an open medical language model; principal applicant and lead of the BMFTR-funded PathFold project.' WHERE `role` = 'Senior Researcher (AI)' AND `organization` LIKE '%DFKI%' AND (`description` IS NULL OR `description` = '');
--> statement-breakpoint
UPDATE `experience` SET `description` = 'Machine learning for anti-doping and clinical time series: the CASPIAN decision-support platform with the World Anti-Doping Agency, used at the Paris 2024 Olympic Games, the SACNN model and the STT-LLM tokenizer.' WHERE `role` = 'Researcher (AI)' AND `organization` LIKE '%DFKI%' AND (`description` IS NULL OR `description` = '');
--> statement-breakpoint
UPDATE `experience` SET `description` = 'Graduate courses on Data Science and AI in Companies, a seminar on Building LLMs, and supervision of more than 40 projects and theses.' WHERE `role` = 'Teaching Assistant' AND `organization` LIKE '%Saarland%' AND (`description` IS NULL OR `description` = '');
--> statement-breakpoint
UPDATE `experience` SET `description` = 'ATLAS Collaboration. C++ and Python data-processing pipelines and data-driven background estimation for the vector-like-quark search.' WHERE `role` = 'Research Scientist' AND `organization` LIKE '%CERN%' AND (`description` IS NULL OR `description` = '');
--> statement-breakpoint
UPDATE `experience` SET `end_date` = '2025' WHERE `role` = 'Teaching Assistant' AND `organization` LIKE '%Saarland%' AND (`end_date` IS NULL OR `end_date` = '');
--> statement-breakpoint
INSERT INTO `experience` (`role`, `organization`, `location`, `start_date`, `end_date`, `description`, `sort_order`) SELECT 'Data Scientist', 'ICEF GmbH', 'Germany', '2018', '2020', 'Demand-forecasting and recommendation models for an international education platform.', 5 WHERE NOT EXISTS (SELECT 1 FROM `experience` WHERE `organization` LIKE 'ICEF%');
--> statement-breakpoint
UPDATE `education` SET `description` = 'Specialisation: machine learning, time-series modelling, statistical learning, foundation models and explainable AI.' WHERE `degree` LIKE 'PhD%' AND (`description` IS NULL OR `description` = '');
--> statement-breakpoint
UPDATE `education` SET `description` = 'Specialisation: statistical modelling and inference, data-driven estimation, algorithms and high-throughput data processing.' WHERE `degree` LIKE 'MSc%' AND (`description` IS NULL OR `description` = '');
