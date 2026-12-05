// FAQ content for service pages — single source for the visible sections AND the
// FAQPage JSON-LD, so schema always matches what is on the page.

export interface Faq {
	q: string
	a: string
}

export const gridscoreFaqs: Faq[] = [
	{
		q: 'Where does the data come from?',
		a: "Exclusively from official, publicly accessible sources: redispatch measure lists from Netztransparenz.de at TSO level and official DSO publications at distribution level; the Marktstammdatenregister (Bundesnetzagentur) for plants and grid connection points; the Netzentwicklungsplan project library (netzentwicklungsplan.de) and BNetzA's netzausbau.de monitoring for grid build-out; the grid operators' published connection-capacity indications; and SMARD and Regelleistung.net market data for revenue context. Grid mapping builds on OpenStreetMap data (© OpenStreetMap contributors). Every figure in the workspace traces to its source."
	},
	{
		q: 'Does GridScore guarantee grid capacity at a substation?',
		a: 'No. GridScore supports early-stage screening and prioritization. Binding capacity confirmations only come from the relevant grid operator through the formal connection process; GridScore helps you decide where that process is worth starting.'
	},
	{
		q: 'What does GridScore cover?',
		a: "Germany's 380 kV transmission network across all four TSO regions, with progressive expansion into the 110 kV distribution grid. The availability and precision of individual indicators depend on what the relevant grid operators publish."
	},
	{
		q: 'Who is it for?',
		a: 'BESS developers and investors managing multiple development opportunities — screening new sites, prioritizing an existing pipeline, or evaluating projects for acquisition.'
	},
	{
		q: 'Can Revolt look at a specific project in depth?',
		a: 'Yes. Project-specific grid risk assessments, connection reviews and strategic support are available through Grid Advisory, independently of a GridScore subscription.'
	}
]

export const fcaFaqs: Faq[] = [
	{
		q: 'What is a flexible connection agreement (FCA)?',
		a: 'A flexible connection agreement — in Germany also discussed as a flexible Netzanschlussvereinbarung — is a grid connection contract in which the grid operator may limit the connection’s import or export at defined times, in exchange for a connection that is available sooner or at all. German grid operators are rolling out standardised FCA frameworks for battery storage.'
	},
	{
		q: 'Is curtailment under an FCA compensated?',
		a: 'Generally no. The operating limits are agreed contractually, so curtailment within those limits is not compensated the way statutory redispatch curtailment is. That makes the expected frequency and depth of the limitations a commercial question to answer before signing.'
	},
	{
		q: 'How much revenue does an FCA cost a battery project?',
		a: 'It depends on the limitation rules, the battery’s duration and the local grid situation. For an indicative two-hour battery under a representative agreement, our modelling shows an impact of around −12% of annual revenue, concentrated in congested winter weeks. Each draft agreement produces its own number — that number is the deliverable of the analysis.'
	},
	{
		q: 'Can the terms of an FCA be negotiated?',
		a: 'The core templates are largely standardised, but offers often contain project-specific parameters and variants — firm-capacity options, Überbauung, alternative connection points. An independent, quantified assessment of each variant gives you a concrete basis for the discussion with the operator.'
	}
]

export const advisoryFaqs: Faq[] = [
	{
		q: 'What does a grid advisory engagement cover?',
		a: 'Independent grid studies, project-specific risk assessments, connection-offer and FCA reviews, and strategic support through the German connection process — scoped as fixed deliverables, for development and investment decisions.'
	},
	{
		q: 'How do I find a grid connection for a battery project in Germany?',
		a: 'Grid connection capacity is allocated by the grid operators — at transmission level through the maturity-based Reifegradverfahren, at distribution level operator by operator. In practice, finding a connection means screening substations and grid areas for capacity signals, congestion exposure and planned build-out before approaching operators. Revolt supports this with GridScore screening and project-specific studies.'
	},
	{
		q: 'Do you work with data centers and other large consumers?',
		a: 'Yes. The same grid-access logic — and the Reifegradverfahren at transmission level — applies to storage, renewables and large consumers such as data centers. The screening and assessment work is the same discipline.'
	}
]

// Build a schema.org FAQPage object from a FAQ list
export const faqSchema = (faqs: Faq[]) => ({
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	mainEntity: faqs.map((f) => ({
		'@type': 'Question',
		name: f.q,
		acceptedAnswer: { '@type': 'Answer', text: f.a }
	}))
})
