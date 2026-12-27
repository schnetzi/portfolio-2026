<template>
	<div class="HomePage">
		<TheHeader />

		<main id="content">
			<div class="HomePage__header">
				<section class="HomePage__hero l-wrapper l-columns">
					<div class="HomePage__photo">
						<img :src="photo" alt="Portrait of Paul Schnetzinger" width="600" height="600" fetchpriority="high">
					</div>
					<p class="HomePage__role HomePage__reveal">
						<span>{{ site.role }}&nbsp;·&nbsp;{{ site.city }}</span>
					</p>
					<div class="HomePage__lead">
						<h1 class="HomePage__reveal">
							<span>{{ site.heading }}</span>
						</h1>
						<p class="HomePage__intro">
							{{ site.intro }}
						</p>
						<p class="HomePage__actions">
							<a :href="`mailto:${site.email}`" class="HomePage__button">Get in touch</a>
							<a :href="site.github">GitHub</a>
							<a :href="site.linkedin">LinkedIn</a>
						</p>
					</div>
				</section>
				<svg viewBox="0 0 1200 600" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
					<path pathLength="1" d="M620 0 760 210 1010 190 1200 290" />
					<path pathLength="1" d="M760 210 700 400 930 470 1010 190" />
					<path pathLength="1" d="M700 400 560 600M930 470 990 600M930 470 1200 380M1010 190 1060 0" />
					<g>
						<circle cx="760" cy="210" r="5" />
						<circle cx="1010" cy="190" r="5" />
						<circle cx="700" cy="400" r="5" />
						<circle cx="930" cy="470" r="5" />
					</g>
				</svg>
			</div>

			<div class="HomePage__thread">
				<span class="HomePage__line" aria-hidden="true" />

				<section id="work" class="HomePage__work l-wrapper" aria-labelledby="work-title">
					<h2 id="work-title">
						Selected work
					</h2>
					<!-- The first two projects get the full story, the order comes from Storyblok. -->
					<WorkProject v-for="(project, index) in site.projects" :key="project._uid" :project="project" :compact="index > 1" class="HomePage__node" />
				</section>

				<PageSection id="experience" title="Experience">
					<ol class="HomePage__career">
						<li v-for="job in site.jobs" :key="job._uid" class="HomePage__node">
							<h3>{{ job.title }}, {{ job.company }}</h3>
							<p class="HomePage__period">
								{{ job.period }}
							</p>
							<p>{{ job.text }}</p>
						</li>
					</ol>
				</PageSection>
			</div>

			<PageSection id="side-projects" title="Side projects">
				<ul class="HomePage__grid">
					<li v-for="project in site.side_projects" :key="project._uid">
						<h3>
							<a v-if="project.url" :href="project.url">{{ project.title }}</a>
							<template v-else>
								{{ project.title }}
							</template>
						</h3>
						<p>{{ project.text }}</p>
					</li>
				</ul>
			</PageSection>

			<PageSection id="skills" title="Skills from all my work">
				<dl class="HomePage__rows">
					<div v-for="skill in site.skills" :key="skill._uid" class="l-columns">
						<dt>{{ skill.group }}</dt>
						<dd>{{ skill.items }}</dd>
					</div>
				</dl>
			</PageSection>

			<PageSection id="education" title="Education and certifications">
				<ul class="HomePage__rows">
					<li v-for="entry in site.education" :key="entry._uid" class="l-columns">
						<p class="HomePage__period">
							{{ entry.period }}
						</p>
						<div>
							<h3>{{ entry.title }}</h3>
							<p v-if="entry.place">
								{{ entry.place }}
							</p>
						</div>
					</li>
				</ul>
			</PageSection>

			<section id="contact" class="HomePage__contact" aria-labelledby="contact-title">
				<div class="l-wrapper l-columns">
					<p>Contact</p>
					<div>
						<h2 id="contact-title">
							{{ site.contact_heading }}
						</h2>
						<p class="HomePage__actions">
							<a :href="`mailto:${site.email}`" class="HomePage__button">{{ site.email }}</a>
							<a :href="site.github">GitHub</a>
							<a :href="site.linkedin">LinkedIn</a>
						</p>
					</div>
				</div>
			</section>
		</main>

		<TheFooter />
	</div>
</template>

<script setup lang="ts">
import photo from '~/assets/paul-schnetzinger.webp';

const site = await useSite();

usePageSeo(`${authorName} – ${site.role}, ${site.city}`, site.description);

const { siteUrl } = useRuntimeConfig().public;

useHead({
	script: [{
		type: 'application/ld+json',
		innerHTML: {
			'@context': 'https://schema.org',
			'@type': 'Person',
			'name': authorName,
			'jobTitle': site.role,
			'description': site.description,
			'url': new URL('/', siteUrl).href,
			'image': new URL('/paul-schnetzinger.jpg', siteUrl).href,
			'email': `mailto:${site.email}`,
			'address': { '@type': 'PostalAddress', 'addressLocality': site.city, 'addressCountry': 'AT' },
			'worksFor': { '@type': 'Organization', 'name': 'haelsi' },
			'alumniOf': site.education.filter(({ place }) => place).map(({ place }) => ({ '@type': 'CollegeOrUniversity', 'name': place })),
			'knowsLanguage': ['de', 'en'],
			'sameAs': [site.linkedin, site.github],
		},
	}],
});
</script>

<style>
.HomePage {
	isolation: isolate;
}

/* White text on the dark areas */
.HomePage .TheHeader,
.HomePage__header,
.HomePage__contact {
	color: #ffffff;

	a:hover {
		color: #ffffff;
	}

	a {
		text-decoration-color: currentcolor;
	}

	:focus-visible {
		outline-color: #ffffff;
	}

	@media print {
		color: inherit;
	}
}

.HomePage__header {
	position: relative;

	&::before,
	svg {
		position: absolute;
		z-index: -1;
		inset: -12rem 0 0; /* reaches behind the navigation, the rest is cut off at the top of the page */
	}

	&::before {
		content: '';
		background-color: var(--deep);
	}

	svg {
		width: 100%;
		height: calc(100% + 12rem);
		fill: none;
		stroke: #3fd0c9;
		opacity: 0.12;

		@media (width >= 56rem) {
			opacity: 0.3;
		}
	}

	circle {
		fill: #3fd0c9;
	}

	@media (prefers-reduced-motion: no-preference) {
		path {
			stroke-dasharray: 1;
			animation: draw-network 1.8s ease-out 0.4s both;
		}
	}

	@media print {
		&::before,
		svg {
			display: none;
		}
	}
}

@keyframes draw-network {
	from {
		stroke-dashoffset: 1;
	}
}

.HomePage__hero {
	padding-block: clamp(1rem, 6vw, 5rem) clamp(3rem, 8vw, 6.5rem);
	row-gap: 1.25rem;

	/* Phones: photo next to the role, so the button stays on the first screen. */
	@media (width < 56rem) {
		grid-template-columns: auto minmax(0, 1fr);
		column-gap: 1.25rem;
		align-items: center;
	}

	h1 {
		font-size: clamp(2.25rem, 5.4vw, 4rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.08;
	}
}

.HomePage__photo {
	align-self: start;
	width: clamp(4.5rem, 20vw, 8rem);

	img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 50%;
	}
}

.HomePage__role {
	font-weight: 700;
}

/* A white bar wipes over each line and leaves the text behind. */
.HomePage__reveal {
	--delay: 0.1s;

	@media (prefers-reduced-motion: no-preference) {
		span {
			background: linear-gradient(#ffffff, #ffffff) no-repeat left / 0 100%;
			-webkit-box-decoration-break: clone;
			box-decoration-break: clone; /* one bar per line */
			animation:
				wipe 0.5s ease-in var(--delay),
				appear 0s calc(var(--delay) + 0.25s) both;
		}
	}
}

h1.HomePage__reveal {
	--delay: 0.3s;
}

@keyframes wipe {
	0% {
		background-position: right;
		background-size: 0 100%;
	}

	45% {
		background-position: right;
		background-size: 100% 100%;
	}

	55% {
		background-position: left;
		background-size: 100% 100%;
	}

	100% {
		background-position: left;
		background-size: 0 100%;
	}
}

@keyframes appear {
	from {
		color: transparent;
	}
}

.HomePage__lead {
	@media (width < 56rem) {
		grid-column: 1 / -1;
	}
}

@media (width >= 56rem) {
	.HomePage__photo {
		grid-row: 1 / 3;
		width: var(--aside);
	}
}

.HomePage__intro {
	margin-top: 1.5rem;
	max-width: 60ch;
}

.HomePage__actions {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 1rem 2rem;
	margin-top: 1.75rem;
	font-weight: 700;

	a:not(.HomePage__button) {
		padding-block: 0.5rem;
	}

	@media print {
		display: none;
	}
}

/* Button padding also makes the link easy to tap. */
.HomePage .HomePage__button {
	display: inline-block;
	max-width: 100%;
	padding: 0.875rem min(1.75rem, 6vw);
	border-radius: 0.5rem;
	background-color: var(--signal);
	color: #142542;
	text-decoration: none;

	&:hover {
		color: #142542;
		text-decoration: underline;
	}
}

/* One line through the projects and jobs. It sits between the two columns, on phones left of the text. */
.HomePage__thread {
	--line-position: calc(max(0px, (100% - 78rem) / 2) + var(--padding) + 0.4375rem);

	position: relative;

	@media (width >= 56rem) {
		--line-position: calc(max(0px, (100% - 78rem) / 2) + var(--padding) + var(--aside) + var(--gap) / 2);
	}

	@media (width < 56rem) {
		> .l-wrapper {
			padding-left: calc(var(--padding) + 2rem);
		}
	}
}

.HomePage__line {
	position: absolute;
	inset-block: 0;
	left: calc(var(--line-position) - 1px);
	width: 2px;
	background-color: var(--line);

	&::before {
		content: '';
		position: absolute;
		inset: 0;
		background-color: var(--accent);
		transform-origin: top;
	}
}

.HomePage__node {
	position: relative;

	&::before {
		content: '';
		position: absolute;
		top: var(--dot-top);
		left: var(--dot-left, -2rem);
		width: 0.875rem;
		height: 0.875rem;
		border: 2px solid var(--accent);
		border-radius: 50%;
		background-color: var(--accent);
	}
}

/* Scrolling draws the line. The tracked area is a thin band, so the tip stays at 70% of the screen height. */
@supports (animation-timeline: view()) {
	@media screen and (prefers-reduced-motion: no-preference) {
		.HomePage__line::before {
			animation: draw-line linear both;
			animation-timeline: view(block 69% 30%);
		}

		.HomePage__node::before {
			animation: fill-dot linear both;
			animation-timeline: view(block 69% 30%);
		}
	}
}

@keyframes draw-line {
	from {
		transform: scaleY(0);
	}
}

@keyframes fill-dot {
	from {
		border-color: var(--line);
		background-color: var(--page);
	}
}

.HomePage__work {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: clamp(4rem, 8vw, 6.5rem);
	padding-top: clamp(3.5rem, 8vw, 6.5rem);

	> h2 {
		margin-bottom: -2.5rem;

		/* Next to the first project, like the other section headings */
		@media (width >= 56rem) {
			position: absolute;
			margin-top: 0.5rem;
		}
	}

	.HomePage__node {
		--dot-top: calc(var(--title) * 0.55 - 0.4375rem);

		@media (width >= 56rem) {
			--dot-left: calc(var(--aside) + var(--gap) / 2 - 0.4375rem);
		}
	}
}

.HomePage__rows {
	> * {
		padding-block: 1.5rem;
		border-top: 1px solid var(--line);
		break-inside: avoid;
	}

	h3,
	dt {
		font-size: 1.125rem;
		font-weight: 700;
		line-height: 1.3;
		letter-spacing: -0.01em;
	}

	h3 + p {
		margin-top: 0.5rem;
		max-width: 62ch;
	}

	h3 + p,
	dd {
		color: var(--muted);
	}
}

.HomePage__career {
	display: grid;
	gap: 2.5rem;

	li {
		--dot-top: 0.35rem;

		break-inside: avoid;

		@media (width >= 56rem) {
			--dot-left: calc(var(--gap) / -2 - 0.4375rem);
		}
	}

	/* The line ends at the first job */
	li:last-child::after {
		content: '';
		position: absolute;
		top: 1.225rem;
		bottom: 0;
		left: calc(var(--dot-left, -2rem) + 0.4375rem - 1px);
		width: 2px;
		background-color: var(--page);
	}

	h3 {
		font-size: 1.125rem;
		line-height: 1.4;
		letter-spacing: -0.01em;
	}

	p:last-child {
		margin-top: 0.5rem;
		max-width: 62ch;
		color: var(--muted);
	}
}

.HomePage__period {
	color: var(--muted);
	font-size: 1rem;
	font-variant-numeric: tabular-nums;
}

.HomePage__grid {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 2rem var(--gap);

	@media (width >= 40rem) {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	h3 {
		margin-bottom: 0.5rem;
		font-size: 1.125rem;
		line-height: 1.3;
	}

	p {
		color: var(--muted);
	}
}

.HomePage__contact {
	margin-top: var(--section);
	padding-block: clamp(3.5rem, 8vw, 6.5rem);
	background-color: var(--deep);

	p {
		font-weight: 700;
	}

	h2 {
		max-width: 26ch;
		font-size: clamp(1.75rem, 3.6vw, 2.5rem);
		line-height: 1.1;
		letter-spacing: -0.03em;
	}

	@media print {
		padding-block: 0;
		background: none;
	}
}
</style>
