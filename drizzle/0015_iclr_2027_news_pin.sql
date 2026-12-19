ALTER TABLE `news` ADD `pinned` integer DEFAULT false NOT NULL;--> statement-breakpoint
-- Keep the grant announcement in the landing-page "Latest news" box.
UPDATE `news` SET `pinned` = 1 WHERE `title` LIKE 'Received BMFTR Postdoc Grant%' AND NOT EXISTS (SELECT 1 FROM `news` WHERE `pinned` = 1);
--> statement-breakpoint
INSERT INTO `news` (`date`, `title`, `body_markdown`, `category`, `url`, `published`, `pinned`, `created_at`, `updated_at`)
SELECT '2026-12-19', 'Paper accepted at ICLR 2027, San Francisco.', '', 'Publication', 'https://arxiv.org/abs/2609.39484', 1, 0, '2026-12-19T00:00:00.000Z', '2026-12-19T00:00:00.000Z'
WHERE NOT EXISTS (SELECT 1 FROM `news` WHERE `title` LIKE 'Paper accepted at ICLR 2027%');
--> statement-breakpoint
UPDATE `publications` SET `year` = 2027, `venue_tag` = 'ICLR 2027', `venue_short` = 'ICLR 2027',
  `venue` = 'In International Conference on Learning Representations (ICLR 2027), San Francisco, USA.',
  `type` = 'Conference', `status` = 'Accepted', `highlight` = 1, `published` = 1, `sort_order` = 1,
  `paper_url` = 'https://arxiv.org/abs/2609.39484', `pdf_url` = 'https://arxiv.org/pdf/2609.39484'
WHERE `title` LIKE 'CAMOS:%';
