import { getLocation, parse, printParseErrorCode, type ParseError } from 'jsonc-parser';
import { ParticipantSchema, type Participant } from './schema.ts';

/** Raw contents of every participants/*.json, read at build time. Files starting with `_` are skipped. */
const files = import.meta.glob<string>(['/participants/*.json', '!/participants/_*.json'], {
	query: '?raw',
	import: 'default',
	eager: true
});

/** Parses one participant file (JSON with comments). Throws a readable error if it's invalid. */
export function parseParticipant(path: string, text: string): Participant {
	const errors: ParseError[] = [];
	const json: unknown = parse(text, errors, { allowTrailingComma: true });
	if (errors.length > 0) {
		const details = errors.map((e) => {
			const loc = getLocation(text, e.offset).path.join('.') || 'root';
			return `\t${loc}: ${printParseErrorCode(e.error)}`;
		});
		throw new Error(`Invalid participant file '${path}':\n${details.join('\n')}`);
	}

	const result = ParticipantSchema.safeParse(json);
	if (!result.success) {
		const details = result.error.issues.map((i) => `\t${i.path.length ? `'${i.path.join('.')}': ` : ''}${i.message}`);
		throw new Error(`Invalid participant file '${path}':\n${details.join('\n')}`);
	}
	return result.data;
}

export const participantFiles = Object.entries(files).map(([path, text]) => ({ path, text }));

/** All valid participants. Invalid files are skipped here; the tests make sure none get merged. */
export const participants: Participant[] = participantFiles.flatMap(({ path, text }) => {
	try {
		return [parseParticipant(path, text)];
	} catch (e) {
		console.error((e as Error).message);
		return [];
	}
});
