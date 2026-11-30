import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { describe, expect, it } from 'vitest';
import { site } from '../content.ts';
import { participantFiles, parseParticipant } from './participants.ts';

describe('participants', () => {
	it.each(participantFiles)('$path is valid', ({ path, text }) => {
		const p = parseParticipant(path, text);
		expect(basename(path).toLowerCase(), 'File name must be <githubAccountName>.json').toBe(
			`${p.githubAccountName.toLowerCase()}.json`
		);
	});

	it('has no more registrations than spots', () => {
		expect(participantFiles.length).toBeLessThanOrEqual(site.spots);
	});

	it('template is valid', () => {
		const path = 'participants/_template.json';
		expect(() => parseParticipant(path, readFileSync(path, 'utf8'))).not.toThrow();
	});
});
