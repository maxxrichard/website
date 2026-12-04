-- Two points per research direction; shorter page intros; small wording edits.
UPDATE `research_areas` SET `highlights` = 'SACNN, a self-attention CNN over 50,450 longitudinal profiles (IJCAI 2024)
Quantisation and distillation for deployment on constrained hardware' WHERE `title` = 'Machine Learning';
--> statement-breakpoint
UPDATE `research_areas` SET `highlights` = 'MedLLM, an open 0.1B-parameter medical language model, released on Hugging Face
STT-LLM, a structural-temporal tokenizer for Mistral and LLaMA (ICML 2026)' WHERE `title` = 'Foundation Models';
--> statement-breakpoint
UPDATE `research_areas` SET `highlights` = 'AgentPLM, reasoning-augmented decoding with tool calls over ESM-2 (ICML 2026 workshop)
SciAgent, an agent platform on LangGraph and MCP, used by 25 scientists' WHERE `title` = 'Agentic Framework';
--> statement-breakpoint
UPDATE `research_areas` SET `highlights` = 'LongMoE, a trajectory-aware mixture of experts for longitudinal multimodal learning
CAMOS, a coupled oscillatory state-space model for multimodal clinical time series' WHERE `title` = 'Multimodal Learning';
--> statement-breakpoint
UPDATE `research_areas` SET `highlights` = 'Doctoral thesis: Anomaly Detection in Longitudinal Clinical Profile
More than 50% sensitivity at 99% specificity on real anti-doping time series' WHERE `title` = 'Anomaly Detection';
--> statement-breakpoint
UPDATE `research_areas` SET `highlights` = 'PathFold, a BMFTR-funded project (2026 to 2029) with Saarland University and DZNE
Folding pathways over time, beyond static end states' WHERE `title` = 'Protein Folding';
--> statement-breakpoint
UPDATE `research_areas` SET `highlights` = 'Health-AI: early Alzheimer''s detection from longitudinal multimodal data, with DZNE
MedLLM for grounded medical question answering' WHERE `title` = 'Healthcare';
--> statement-breakpoint
UPDATE `research_areas` SET `highlights` = '3S-Project: detecting urine sample swapping from longitudinal steroid profiles
EPOPredict and MARVIN: detection of rhEPO misuse and identical steroid profiles' WHERE `title` = 'Sports Doping';
--> statement-breakpoint
UPDATE `experience` SET `description` = REPLACE(`description`, ', used at the Paris 2024 Olympic Games,', ',') WHERE `role` = 'Researcher (AI)';
--> statement-breakpoint
UPDATE `experience` SET `description` = REPLACE(`description`, 'more than 40 projects and theses', 'multiple projects and theses') WHERE `role` = 'Teaching Assistant';
--> statement-breakpoint
UPDATE `profile` SET `teaching_intro` = 'I have worked as Teaching Assistant (Lead) at **Saarland University**. Primarily responsible for coordinating all teaching activities, including lecture preparation, thesis supervision, etc.' WHERE `teaching_intro` LIKE 'I am currently working as a Teaching Assistant%';
--> statement-breakpoint
UPDATE `profile` SET `media_intro` = 'Our research has been featured by media outlets, from anti-doping technology to AI applications in healthcare and sports.' WHERE `media_intro` LIKE 'Our research and project outcomes%';
--> statement-breakpoint
UPDATE `profile` SET `blog_intro` = 'Insights on AI and data science, with updates on my latest research, conference presentations and emerging trends.' WHERE `blog_intro` LIKE 'Welcome to my blog%';
--> statement-breakpoint
UPDATE `blog_posts` SET `excerpt` = REPLACE(`excerpt`, ' — rather than a supplementary tool — ', ' '), `content_markdown` = REPLACE(`content_markdown`, ' — rather than a supplementary tool — ', ' ');
