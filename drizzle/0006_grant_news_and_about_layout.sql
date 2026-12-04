-- Grant news: date and amount. About texts restructured: a lead sentence with key facts (home), a lead with sections (About page).
UPDATE `news` SET `date` = '2026-10-01', `title` = REPLACE(`title`, '€0.6 Mio', '€0.7 Mio') WHERE `title` LIKE '%BMFTR%Grant%';
--> statement-breakpoint
UPDATE `profile` SET `about_markdown` = 'I pre-train **foundation models** and build **anomaly detection** methods for longitudinal data, and apply them to **protein folding**, **neurodegenerative disease** and **anti-doping**.

- **Position** Senior Researcher (AI) at the German Research Center for Artificial Intelligence (DFKI)
- **Education** PhD in Computer Science, Saarland University, and MSc in Physics, University of Bonn
- **Research** More than seven years of experience, with first-author papers at ICML, NeurIPS, AAAI and IJCAI
- **Funding** Principal applicant and lead of the BMFTR-funded PathFold project, with Saarland University and DZNE' WHERE `about_markdown` LIKE 'I am a Senior Researcher at the German Research Center%';
--> statement-breakpoint
UPDATE `profile` SET `about_page_markdown` = '## Background

I am a Senior Researcher at the German Research Center for Artificial Intelligence (DFKI) in Saarbrücken, working on large language model pre-training. I hold a PhD in Computer Science (Dr.-Ing.) from Saarland University and an MSc in Physics from the University of Bonn. Before turning to computer science I worked in experimental particle physics at CERN, in the ATLAS Collaboration.

## Methods

My research is about **foundation models** and how they are built: data pipelines, tokenisation, **pre-training** curricula, and making models small enough to run on constrained hardware. I pre-trained and released **MedLLM**, an open medical language model at the sub-billion-parameter scale, and designed **STT-LLM**, a structural-temporal tokenizer that adapts language models to longitudinal clinical profiles (ICML 2026). A second thread is **anomaly detection** in time series and longitudinal data, the subject of my doctoral thesis.

## Applications

I apply these methods where the data are hard and the stakes are real. In **anti-doping**, I built detection methods and the CASPIAN decision-support platform with the World Anti-Doping Agency, used at the Paris 2024 Olympic Games. In **healthcare**, I work on the early detection of **Alzheimer''s disease** from longitudinal multimodal data. With **PathFold**, a BMFTR-funded project I lead with Saarland University and DZNE, I study how proteins **fold and misfold** over time.

## Publications and teaching

I have first-author papers at ICML, NeurIPS, AAAI and IJCAI. At Saarland University I taught graduate courses on data science, AI in companies and building LLMs, and supervised more than 40 projects and theses.' WHERE `about_page_markdown` LIKE 'I am a Senior Researcher at the German Research Center%' AND `about_page_markdown` NOT LIKE '%## Methods%';
