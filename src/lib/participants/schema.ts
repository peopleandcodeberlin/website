import { z } from 'zod';

/** Replaces empty strings and empty arrays with null, so optional fields can be left blank. */
const emptyToNull = (v: unknown) => (v === '' || (Array.isArray(v) && v.length === 0) ? null : v);

const optionalBoolean = z
	.boolean()
	.nullish()
	.transform((v) => v ?? false);
const optionalUrl = z.preprocess(emptyToNull, z.url().nullish());
const tags = (message?: string) => z.array(z.string().min(1)).min(1, message);

export const ParticipantSchema = z.strictObject({
	realName: z.strictObject({
		givenName: z.string().min(2, 'Must be 2 or more characters long').max(100),
		familyName: z.string().min(2, 'Must be 2 or more characters long').max(100),
		placeFamilyNameFirst: optionalBoolean,
		hideFamilyNameOnWebsite: optionalBoolean
	}),
	githubAccountName: z.string().regex(/^(?!-)(?!.*--)[A-Za-z0-9-]{1,39}$/, 'Must be a valid GitHub account name'),
	codebergAccountName: z.preprocess(emptyToNull, z.string().regex(/^[a-zA-Z0-9_.-]{1,40}$/).nullish()),
	company: z.preprocess(emptyToNull, z.string().min(2).max(200).nullish()),
	when: z
		.strictObject({ friday: z.boolean(), saturday: z.boolean() })
		.refine(({ friday, saturday }) => friday || saturday, 'Either Friday or Saturday must be set to true'),
	iCanTakeNotesDuringSessions: z.boolean(),
	tags: tags('Tags cannot be empty'),
	vegan: optionalBoolean,
	vegetarian: optionalBoolean,
	allergies: z.preprocess(emptyToNull, tags().nullish()),
	whatIsMyConnectionToCode: z.string().min(3).max(200),
	whatCanIContribute: z.string().min(3).max(200),
	tShirtSize: z.preprocess((v) => {
		const size = emptyToNull(v);
		if (size == null) return null;
		const upper = String(size).toUpperCase();
		return upper === 'XXL' ? '2XL' : upper === 'XXXL' ? '3XL' : upper;
	}, z.enum(['S', 'M', 'L', 'XL', '2XL', '3XL']).nullish()),
	mastodon: optionalUrl,
	linkedin: optionalUrl,
	X: z.preprocess(
		emptyToNull,
		z
			.string()
			.regex(/^[a-zA-Z_]{1}[a-zA-Z0-9_]{0,14}$/, 'Must be a valid X handle: /^[a-zA-Z_]{1}[a-zA-Z0-9_]{0,14}$/')
			.nullish()
	),
	website: optionalUrl
});

export type Participant = z.infer<typeof ParticipantSchema>;
