-- Multimodal Learning replaces LLM Pre-training; sports-doping bullets; experience text; PathFold partners removed; publications linked to projects.
UPDATE `research_areas` SET `title` = 'Multimodal Learning', `description` = 'Learning from several kinds of data at once: clinical records, imaging and biomarkers, measured at irregular intervals over years.', `highlights` = 'LongMoE, a trajectory-aware mixture of experts for longitudinal multimodal learning
CAMOS, a coupled oscillatory state-space model for multimodal clinical time series
DiGAN, a diffusion-guided attention network for early Alzheimer''s detection (AAAI 2026)', `icon` = 'chat' WHERE `title` = 'LLM Pre-training';
--> statement-breakpoint
UPDATE `research_areas` SET `highlights` = '3S-Project: detecting urine sample swapping from longitudinal steroid profiles
EPOPredict and MARVIN: detection of rhEPO misuse and identical steroid profiles
With the World Anti-Doping Agency, the German Sport University Cologne and the University of Copenhagen' WHERE `title` = 'Sports Doping';
--> statement-breakpoint
UPDATE `experience` SET `description` = 'LLM pre-training and multimodal learning. Pre-trained and released MedLLM, an open medical language model, and designed LongMoE, a mixture-of-experts model for longitudinal multimodal clinical data.' WHERE `role` = 'Senior Researcher (AI)' AND `description` LIKE '%SciAgent%';
--> statement-breakpoint
UPDATE `projects` SET `partners` = NULL WHERE `slug` = 'pathfold';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = 'marvin', `paper_url` = 'https://www.nature.com/articles/s41598-026-43502-y' WHERE `title` LIKE 'Detection of Sample Swapping in Anti-doping Investigations%';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = 'epopredict', `paper_url` = 'https://link.springer.com/chapter/10.1007/978-3-031-67256-9_6' WHERE `title` = 'Generative AI in Anti-Doping Analysis in Sports';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = 'health-ai' WHERE `title` LIKE 'DiGAN:%';
--> statement-breakpoint
UPDATE `publications` SET `project_slug` = '3s-project' WHERE `title` LIKE 'STT-LLM:%';
