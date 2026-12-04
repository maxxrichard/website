ALTER TABLE `research_areas` ADD `highlights` text;
--> statement-breakpoint
UPDATE `research_areas` SET `description` = 'Statistical learning, time-series modelling and explainable AI, built for real, irregular data rather than for benchmarks.', `highlights` = 'SACNN, a self-attention CNN over 50,450 longitudinal profiles (IJCAI 2024)
DiGAN, latent diffusion with an attention CNN for early Alzheimer''s detection (AAAI 2026)
Quantisation and distillation for deployment on constrained hardware' WHERE `title` = 'Machine Learning';
--> statement-breakpoint
UPDATE `research_areas` SET `description` = 'Large language models and protein language models, from data and architecture to evaluation.', `highlights` = 'MedLLM, an open 0.1B-parameter medical language model, released on Hugging Face
STT-LLM, a structural-temporal tokenizer for Mistral and LLaMA (ICML 2026)
Protein language models (ESM-2) for folding and design' WHERE `title` = 'Foundation Models';
--> statement-breakpoint
UPDATE `research_areas` SET `description` = 'Language-model agents that reason, call tools and verify their results, built for scientific workflows.', `highlights` = 'AgentPLM, reasoning-augmented decoding with tool calls over ESM-2 (ICML 2026 workshop)
SciAgent, an agent platform on LangGraph and MCP, used by 25 scientists' WHERE `title` = 'Agentic Framework';
--> statement-breakpoint
UPDATE `research_areas` SET `description` = 'Pre-training end to end: data pipelines, tokenisation and curriculum-scheduled training at scale.', `highlights` = 'Web-scale data pipeline with filtering and deduplication, and a 32k-vocabulary tokenizer
Curriculum-scheduled pre-training on about 29.5 billion tokens
Supervised fine-tuning and preference optimisation (SFT, DPO)' WHERE `title` = 'LLM Pre-training';
--> statement-breakpoint
UPDATE `research_areas` SET `description` = 'Finding rare, meaningful deviations in longitudinal and structural-temporal data. The subject of my doctoral thesis.', `highlights` = 'Doctoral thesis: Anomaly Detection in Longitudinal Clinical Profile
More than 50% sensitivity at 99% specificity on real anti-doping time series
CASPIAN decision-support platform, used at the Paris 2024 Olympic Games' WHERE `title` = 'Anomaly Detection';
--> statement-breakpoint
UPDATE `research_areas` SET `description` = 'How amyloid-forming proteins fold and misfold over time, predicted from their amino-acid sequence.', `highlights` = 'PathFold, a BMFTR-funded project (2026 to 2029) with Saarland University and DZNE
Amyloid-beta, tau and alpha-synuclein
Folding pathways over time, beyond static end states' WHERE `title` = 'Protein Folding';
--> statement-breakpoint
UPDATE `research_areas` SET `description` = 'Medical language models and the early detection of neurodegenerative diseases such as Alzheimer''s, from longitudinal clinical data.', `highlights` = 'Health-AI: early Alzheimer''s detection from longitudinal multimodal data, with DZNE
MedLLM for grounded medical question answering
LongMoE, a mixture of experts over more than 100,000 multimodal profiles' WHERE `title` = 'Healthcare';
--> statement-breakpoint
UPDATE `research_areas` SET `description` = 'Detecting doping and sample swapping from the Athlete Biological Passport, with the World Anti-Doping Agency.', `highlights` = 'CASPIAN: more than 60,000 athlete profiles screened at the Paris 2024 Olympic Games
EPOPredict and MARVIN: detection of rhEPO misuse and identical steroid profiles
With WADA, the German Sport University Cologne and the University of Copenhagen' WHERE `title` = 'Sports Doping';
--> statement-breakpoint
UPDATE `education` SET `code_url` = NULL WHERE `degree` LIKE 'MSc%';
--> statement-breakpoint
UPDATE `profile` SET `research_intro` = 'My research projects apply **machine learning** and **foundation models** to **protein folding**, **healthcare** and **anti-doping**, with a focus on longitudinal data and **anomaly detection**.' WHERE `research_intro` LIKE '%quantum computing%';
--> statement-breakpoint
UPDATE `experience` SET `description` = 'LLM pre-training. Pre-trained and released MedLLM, an open medical language model, and lead SciAgent, an agentic AI platform for scientific data.' WHERE `role` = 'Senior Researcher (AI)' AND `description` LIKE '%PathFold%';
--> statement-breakpoint
UPDATE `experience` SET `sort_order` = `sort_order` + 1 WHERE `sort_order` >= 2 AND NOT EXISTS (SELECT 1 FROM `experience` WHERE `role` = 'Postdoctoral Researcher');
--> statement-breakpoint
INSERT INTO `experience` (`role`, `organization`, `organization_url`, `location`, `start_date`, `end_date`, `description`, `sort_order`) SELECT 'Postdoctoral Researcher', 'Saarland University', 'https://www.uni-saarland.de', 'Germany', '2026', NULL, 'Principal applicant and lead of PathFold, a BMFTR-funded project (€0.7 Mio., 2026 to 2029) with DFKI and DZNE on how proteins fold and misfold over time.', 2 WHERE NOT EXISTS (SELECT 1 FROM `experience` WHERE `role` = 'Postdoctoral Researcher');
