-- Senior Researcher title on the home page, Health-AI spelling, PathFold picture, PathFold listed first.
UPDATE `profile` SET `hero_subtitle` = REPLACE(`hero_subtitle`, 'Research Scientist (AI)', 'Senior Researcher (AI)'), `job_title` = REPLACE(`job_title`, 'Research Scientist (AI)', 'Senior Researcher (AI)');
--> statement-breakpoint
UPDATE `projects` SET `title` = 'Health-AI', `summary` = REPLACE(`summary`, 'HEALTH-AI', 'Health-AI') WHERE `slug` = 'health-ai' AND `title` = 'HEALTH-AI';
--> statement-breakpoint
UPDATE `projects` SET `image` = '/images/site/project-pathfold.jpg' WHERE `slug` = 'pathfold' AND (`image` IS NULL OR `image` = '');
--> statement-breakpoint
UPDATE `projects` SET `sort_order` = CASE `slug` WHEN 'pathfold' THEN 1 WHEN 'health-ai' THEN 2 ELSE `sort_order` END WHERE `slug` IN ('pathfold', 'health-ai');
