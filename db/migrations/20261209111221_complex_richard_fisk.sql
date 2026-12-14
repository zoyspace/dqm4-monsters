CREATE TABLE `reference_entries` (
	`kind` text NOT NULL,
	`id` integer NOT NULL,
	`data` text NOT NULL,
	PRIMARY KEY(`kind`, `id`)
);
--> statement-breakpoint
CREATE TABLE `monsters` (
	`id` integer PRIMARY KEY NOT NULL,
	`number` integer,
	`name` text NOT NULL,
	`english` text NOT NULL,
	`family` integer NOT NULL,
	`rank` text NOT NULL,
	`slug` text NOT NULL,
	`profile` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `monster_number` ON `monsters` (`number`);--> statement-breakpoint
CREATE TABLE `recipes` (
	`id` integer PRIMARY KEY NOT NULL,
	`result` integer NOT NULL,
	`parent1` integer,
	`parent2` integer,
	`grand1a` integer,
	`grand1b` integer,
	`grand2a` integer,
	`grand2b` integer,
	`minimum` integer NOT NULL,
	FOREIGN KEY (`result`) REFERENCES `monsters`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`parent1`) REFERENCES `monsters`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`parent2`) REFERENCES `monsters`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`grand1a`) REFERENCES `monsters`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`grand1b`) REFERENCES `monsters`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`grand2a`) REFERENCES `monsters`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`grand2b`) REFERENCES `monsters`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `recipe_result` ON `recipes` (`result`);