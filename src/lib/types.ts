export interface PracticeArea {
	id: string;
	num: string;
	title: string;
	summary: string;
	details: string;
	remedies: string[];
	iconName: string;
}

export interface ServiceArea {
	title: string;
	subtitle: string;
	description: string;
	details: string[];
}

export interface BlogPost {
	id: string;
	title: string;
	date: string;
	readTime: string;
	category: string;
	summary: string;
	content: string[];
}

export interface FAQItem {
	q: string;
	a: string;
	category: string;
}

export interface ExtendedService {
	title: string;
	description: string;
	checklist: string[];
}
