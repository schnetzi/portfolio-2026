<template>
	<article class="WorkProject l-columns" :class="{ 'WorkProject--compact': compact }">
		<header>
			<h3>{{ project.title }}</h3>
			<p class="WorkProject__result">
				{{ project.result }}
			</p>
		</header>
		<p class="WorkProject__meta">
			{{ project.years }}<br>
			{{ project.stack }}
		</p>
		<div class="WorkProject__body">
			<dl>
				<div v-if="project.problem && !compact">
					<dt>Problem</dt>
					<dd>{{ project.problem }}</dd>
				</div>
				<div>
					<dt>What I did</dt>
					<dd>
						{{ project.work }}
						<ul v-if="project.details">
							<li v-for="detail in project.details.split('\n')" :key="detail">
								{{ detail }}
							</li>
						</ul>
					</dd>
				</div>
			</dl>
			<BookingCalendar v-if="project.has_calendar" />
		</div>
	</article>
</template>

<script setup lang="ts">
import type { Project } from '~/composables/useSite';

defineProps<{
	project: Project;
	compact?: boolean;
}>();
</script>

<style>
.WorkProject {
	--title: clamp(1.75rem, 3.6vw, 2.5rem);

	row-gap: 1.25rem;

	h3 {
		max-width: 26ch;
		font-size: var(--title);
		font-weight: 700;
	}

	dl {
		display: grid;
		gap: 1.25rem;
		max-width: 62ch;
	}

	dt {
		font-weight: 700;
	}

	dd {
		color: var(--muted);
	}

	dd ul {
		margin-top: 0.5rem;
		padding-left: 1.25rem;
		list-style: disc;
	}

	dd li {
		margin-top: 0.375rem;
	}

	@media (width >= 56rem) {
		header,
		.WorkProject__body {
			grid-column: 2;
		}

		.WorkProject__meta {
			grid-row: 2;
		}
	}
}

.WorkProject__result {
	margin-top: 0.75rem;
	max-width: 38ch;
	color: var(--accent);
	font-size: clamp(1.25rem, 2.2vw, 1.5rem);
	font-weight: 700;
	line-height: 1.35;
}

.WorkProject--compact {
	--title: 1.5rem;

	.WorkProject__result {
		margin-top: 0.5rem;
		font-size: 1.125rem;
	}
}

.WorkProject__meta {
	color: var(--muted);
	font-size: 1rem;
	line-height: 1.75;
}
</style>
