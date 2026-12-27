<template>
	<div class="BookingCalendar" role="img" aria-label="An example booking over two weeks. The lab appointment is on the first Tuesday. After the lab lead time, which skips the weekend, the check-up follows on the second Tuesday.">
		<p>Example: one booking, two appointments</p>
		<ol>
			<li v-for="(day, index) in days" :key="index" :style="{ '--index': index }" :class="`BookingCalendar__day--${day.type}`">
				<span>{{ day.name }}</span>
				<strong v-if="day.label">{{ day.label }}</strong>
			</li>
		</ol>
		<ul>
			<li class="BookingCalendar__day--lead">
				Lab lead time
			</li>
			<li class="BookingCalendar__day--closed">
				Not a working day
			</li>
		</ul>
	</div>
</template>

<script setup lang="ts">
type Day = { name: string; type: 'open' | 'visit' | 'lead' | 'closed'; label?: string };

const days: Day[] = [
	{ name: 'M', type: 'open' },
	{ name: 'T', type: 'visit', label: 'Lab' },
	{ name: 'W', type: 'lead' },
	{ name: 'T', type: 'lead' },
	{ name: 'F', type: 'lead' },
	{ name: 'S', type: 'closed' },
	{ name: 'S', type: 'closed' },
	{ name: 'M', type: 'lead' },
	{ name: 'T', type: 'visit', label: 'Check-up' },
	{ name: 'W', type: 'open' },
	{ name: 'T', type: 'open' },
	{ name: 'F', type: 'open' },
	{ name: 'S', type: 'closed' },
	{ name: 'S', type: 'closed' },
];
</script>

<style>
.BookingCalendar {
	margin-top: 2.5rem;
	max-width: 40rem;
	font-size: 1rem;

	ol {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 0.375rem;
		margin-block: 0.75rem 1rem;
	}

	ol li {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 0.375rem 0.25rem;
		min-height: 6.5rem;
		border: 1px solid var(--line);
		border-radius: 0.375rem;
		background: var(--day);
		font-size: 0.875rem;
		line-height: 1.3;
	}

	strong {
		writing-mode: vertical-rl;
		rotate: 180deg;
		white-space: nowrap;
		letter-spacing: -0.02em;

		@media (width >= 40rem) {
			writing-mode: initial;
			rotate: none;
		}
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
		color: var(--muted);
	}

	ul li {
		display: flex;
		align-items: center;
		gap: 0.5rem;

		&::before {
			content: '';
			width: 1.125rem;
			height: 1.125rem;
			border: 1px solid var(--line);
			border-radius: 0.25rem;
			background: var(--day);
		}
	}
}

.BookingCalendar__day--visit {
	--day: var(--accent);

	color: var(--page);
}

.BookingCalendar__day--lead {
	--day: var(--line);
}

.BookingCalendar__day--closed {
	--day: repeating-linear-gradient(135deg, transparent 0 5px, var(--line) 5px 6px);
}

/* The days fill in one after another while the calendar scrolls into view. */
@supports (animation-timeline: view()) {
	@media screen and (prefers-reduced-motion: no-preference) {
		.BookingCalendar ol {
			view-timeline: --calendar block;
			view-timeline-inset: 0% 20%;
		}

		.BookingCalendar ol li {
			animation: fill-day linear both;
			animation-timeline: --calendar;
			animation-range: entry calc(20% + var(--index) * 5%) entry calc(40% + var(--index) * 5%);
		}
	}
}

@keyframes fill-day {
	from {
		opacity: 0.15;
		scale: 0.92;
	}
}

@media print {
	.BookingCalendar {
		display: none;
	}
}
</style>
