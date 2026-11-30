/**
 * All event facts live here so they can be changed in one place.
 * Anything still undecided is `null` and the UI shows "TBA".
 */
export const site = {
	name: 'PeaC',
	longName: 'People and Code',
	tagline: 'Lorem ipsum dolor sit amet consectetur adipiscing elit.',
	city: 'Berlin',
	venue: null as string | null,
	dates: {
		short: '21–22 May 2027',
		long: 'Friday 21 – Saturday 22 May 2027',
		iso: ['2027-05-21', '2027-05-22']
	},
	registrationOpens: 'February 2027',
	capacity: '50–100',
	/** Places on the registration grid; each participants/*.json fills one. */
	spots: 80,
	price: 'Free',
	contactEmail: null as string | null,
	repoUrl: null as string | null
};

export const nav = [
	{ href: '/unconference', label: 'The unconference' },
	{ href: '/schedule', label: 'Schedule' },
	{ href: '/sponsoring', label: 'Sponsoring' },
	{ href: '/code-of-conduct', label: 'Code of conduct' }
];

export type MealId =
	| 'fri-breakfast'
	| 'fri-lunch'
	| 'fri-dinner'
	| 'sat-breakfast'
	| 'sat-lunch'
	| 'sat-dinner'
	| 'snacks';

export type Slot = {
	time: string;
	title: string;
	note?: string;
	kind: 'meal' | 'session' | 'plenary' | 'evening' | 'door';
	meal?: MealId;
};

export const schedule: { day: string; date: string; slots: Slot[] }[] = [
	{
		day: 'Friday',
		date: '21 May 2027',
		slots: [
			{ time: '09:00', title: 'Doors open & breakfast', kind: 'meal', meal: 'fri-breakfast' },
			{
				time: '10:00',
				title: 'Welcome & marketplace',
				note: 'Elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
				kind: 'plenary'
			},
			{ time: '11:00', title: 'Sessions', note: 'Two slots.', kind: 'session' },
			{ time: '13:00', title: 'Lunch', kind: 'meal', meal: 'fri-lunch' },
			{ time: '14:00', title: 'Sessions', note: 'Three slots.', kind: 'session' },
			{
				time: '17:00',
				title: 'Review & learnings',
				note: 'Labore et dolore magna aliqua ut enim ad minim veniam.',
				kind: 'plenary'
			},
			{ time: '18:00', title: 'Dinner', kind: 'meal', meal: 'fri-dinner' },
			{
				time: '20:00',
				title: 'Dancefloor',
				note: 'Ad minim veniam quis nostrud exercitation ullamco laboris nisi.',
				kind: 'evening'
			},
			{ time: 'Late', title: 'Doors close', kind: 'door' }
		]
	},
	{
		day: 'Saturday',
		date: '22 May 2027',
		slots: [
			{ time: '09:00', title: 'Doors open & breakfast', kind: 'meal', meal: 'sat-breakfast' },
			{
				time: '10:00',
				title: 'Marketplace',
				note: 'Laboris nisi ut aliquip ex ea commodo consequat duis aute irure.',
				kind: 'plenary'
			},
			{ time: '11:00', title: 'Sessions', note: 'Two slots.', kind: 'session' },
			{ time: '13:00', title: 'Lunch', kind: 'meal', meal: 'sat-lunch' },
			{ time: '14:00', title: 'Sessions', note: 'Three slots.', kind: 'session' },
			{ time: '17:00', title: 'Review & learnings', kind: 'plenary' },
			{ time: '18:00', title: 'Dinner & goodbyes', kind: 'meal', meal: 'sat-dinner' },
			{ time: '20:00', title: 'Doors close', kind: 'door' }
		]
	}
];

export type Package = {
	id: MealId;
	day: 'Friday' | 'Saturday' | 'Both days';
	meal: string;
	time: string;
	text: string;
};

export const packages: Package[] = [
	{
		id: 'fri-breakfast',
		day: 'Friday',
		meal: 'Breakfast',
		time: '09:00',
		text: 'Consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
	},
	{
		id: 'fri-lunch',
		day: 'Friday',
		meal: 'Lunch',
		time: '13:00',
		text: 'In voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat.'
	},
	{
		id: 'fri-dinner',
		day: 'Friday',
		meal: 'Dinner',
		time: '18:00',
		text: 'Fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.'
	},
	{
		id: 'sat-breakfast',
		day: 'Saturday',
		meal: 'Breakfast',
		time: '09:00',
		text: 'Non proident sunt in culpa qui officia deserunt mollit anim id.'
	},
	{
		id: 'sat-lunch',
		day: 'Saturday',
		meal: 'Lunch',
		time: '13:00',
		text: 'Deserunt mollit anim id est laborum lorem ipsum dolor sit.'
	},
	{
		id: 'sat-dinner',
		day: 'Saturday',
		meal: 'Dinner',
		time: '18:00',
		text: 'Ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut.'
	},
	{
		id: 'snacks',
		day: 'Both days',
		meal: 'Snacks & drinks',
		time: 'All day',
		text: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad.'
	}
];

export const sampleSessions = [
	{
		format: 'Discussion',
		title: 'Et dolore magna aliqua ut enim ad minim veniam quis',
		meta: 'Dolore magna aliqua ut enim ad',
		text: 'Minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.'
	},
	{
		format: 'Live coding',
		title: 'Nisi ut aliquip ex ea commodo consequat duis',
		meta: 'Veniam quis nostrud exercitation ullamco',
		text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
	},
	{
		format: 'Pairing',
		title: 'Voluptate velit esse cillum dolore eu',
		meta: 'Ut aliquip ex ea commodo',
		text: 'Nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim.'
	},
	{
		format: 'Listening',
		title: 'Proident sunt in culpa qui officia',
		meta: 'Aute irure dolor in reprehenderit in',
		text: 'Mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor.'
	},
	{
		format: 'Show & tell',
		title: 'Dolor sit amet consectetur adipiscing elit',
		meta: 'Velit esse cillum dolore eu fugiat nulla',
		text: 'Do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut.'
	}
];

export const rooms = [
	{
		code: 'OPEN',
		name: 'Open rooms',
		text: 'Pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia.'
	},
	{
		code: 'FLINTA*',
		name: 'FLINTA* room',
		text: 'Sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum.'
	},
	{
		code: 'FIRST',
		name: 'First-timers room',
		text: 'Anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do.'
	},
	{
		code: '2002',
		name: 'Room “2002”',
		text: 'Sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
	},
	{
		code: 'OFFLINE',
		name: 'No-tech room',
		text: 'Eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim.'
	}
];
