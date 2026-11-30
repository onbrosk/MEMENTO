CREATE TABLE `authors` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`surname` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `author_credentials` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`author_id` integer NOT NULL,
	`credential` text,
	`position` text,
	`display_order` integer,
	CONSTRAINT `fk_author_credentials_author_id_authors_id_fk` FOREIGN KEY (`author_id`) REFERENCES `authors`(`id`)
);
--> statement-breakpoint
CREATE TABLE `books` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`ISBN` text,
	`pages` integer,
	`language` integer,
	`author_id` integer,
	`photos_dir` text,
	`on_page` integer,
	`folder_id` integer,
	CONSTRAINT `fk_books_language_book_languages_id_fk` FOREIGN KEY (`language`) REFERENCES `book_languages`(`id`),
	CONSTRAINT `fk_books_author_id_authors_id_fk` FOREIGN KEY (`author_id`) REFERENCES `authors`(`id`),
	CONSTRAINT `fk_books_folder_id_folders_id_fk` FOREIGN KEY (`folder_id`) REFERENCES `folders`(`id`)
);
--> statement-breakpoint
CREATE TABLE `book_languages` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`language` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `book_tags` (
	`tag_id` integer NOT NULL,
	`book_id` integer NOT NULL,
	CONSTRAINT `book_tags_pk` PRIMARY KEY(`tag_id`, `book_id`),
	CONSTRAINT `fk_book_tags_tag_id_tags_id_fk` FOREIGN KEY (`tag_id`) REFERENCES `tags`(`id`),
	CONSTRAINT `fk_book_tags_book_id_books_id_fk` FOREIGN KEY (`book_id`) REFERENCES `books`(`id`)
);
--> statement-breakpoint
CREATE TABLE `folders` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `reading_logs` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`timestamp` integer DEFAULT (cast((julianday('now') - 2440587.5)*86400000 as integer)) NOT NULL,
	`amount` integer NOT NULL,
	`book_id` integer NOT NULL,
	CONSTRAINT `fk_reading_logs_book_id_books_id_fk` FOREIGN KEY (`book_id`) REFERENCES `books`(`id`)
);
--> statement-breakpoint
CREATE TABLE `settings` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`theme` text,
	`language_id` integer,
	`notifications` integer,
	`goal_amount` integer,
	`goal_interval` text,
	CONSTRAINT `fk_settings_language_id_settings_languages_id_fk` FOREIGN KEY (`language_id`) REFERENCES `settings_languages`(`id`),
	CONSTRAINT "settings_id_check" CHECK("id" = 1)
);
--> statement-breakpoint
CREATE TABLE `settings_languages` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`language` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `tags` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`tag` text NOT NULL
);
