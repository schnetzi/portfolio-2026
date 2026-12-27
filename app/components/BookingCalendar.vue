<template>
	<ProjectFigure caption="Try the rule: pick a day for the lab">
		<fieldset class="BookingCalendar">
			<legend class="ProjectFigure__label">
				Example: the lab needs two full working days before the check-up.
			</legend>
			<ol>
				<li v-for="(day, index) in days" :key="index" :class="dayClasses(index)">
					<span aria-hidden="true">{{ day.charAt(0) }}</span>
					<input v-if="index < 5" type="radio" name="lab-day" :value="index" :checked="index === 2" :aria-label="outcomes[index]">
					<strong v-if="isWorkingDay(index)" aria-hidden="true">Check-up</strong>
					<strong v-if="index < 5" class="BookingCalendar__lab" aria-hidden="true">Lab</strong>
				</li>
			</ol>
			<!-- Screen readers get the same sentence as the name of each day. -->
			<p v-for="(outcome, lab) in outcomes" :key="lab" :class="`BookingCalendar__outcome BookingCalendar__outcome--${lab}`" aria-hidden="true">
				{{ outcome }}
			</p>
			<ul aria-hidden="true">
				<li class="BookingCalendar__lead">
					Lab lead time
				</li>
				<li class="BookingCalendar__closed">
					Not a working day
				</li>
			</ul>
		</fieldset>
	</ProjectFigure>
</template>

<script setup lang="ts">
const leadDays = 2;

const week = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const days = [...week, ...week];

const isWorkingDay = (index: number) => index % 7 < 5;

// One entry per day the lab can be on: the working days after it, first the lead time, then the check-up.
const bookings = [0, 1, 2, 3, 4].map((lab) => {
	const next = days.map((_, index) => index).filter(index => index > lab && isWorkingDay(index));

	return { lead: next.slice(0, leadDays), checkUp: next[leadDays]! };
});

const outcomes = bookings.map(({ checkUp }, lab) => `Lab on ${days[lab]}, check-up on ${checkUp > 6 ? 'the next ' : ''}${days[checkUp]}`);

// Every day knows its part in every booking, so the styles only have to look at the picked day.
const dayClasses = (index: number) => [
	{ BookingCalendar__closed: !isWorkingDay(index) },
	...bookings.flatMap(({ lead, checkUp }, lab) => [
		{ [`BookingCalendar__lead--${lab}`]: lead.includes(index) },
		{ [`BookingCalendar__visit--${lab}`]: index === lab || index === checkUp },
	]),
];
</script>

<style>
.BookingCalendar {
	ol {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: min(0.375rem, 1.5cqi); /* cqi: with very large text the days shrink instead of spilling over */
		margin-block: 1rem;
	}

	ol li {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 0.375rem min(0.25rem, 1cqi);
		min-height: 6.5rem;
		border: 1px solid var(--line);
		border-radius: 0.375rem;
		background: var(--day);
		font-size: min(0.875rem, 7cqi);
		line-height: 1.3;

		@container (width >= 30em) {
			padding-inline: 0.5rem;
		}
	}

	/* The whole day is clickable, the circle only shows that it can be picked. */
	input {
		appearance: none;
		width: min(1rem, 100%);
		aspect-ratio: 1;
		border: 2px solid var(--accent);
		border-radius: 50%;
		background-color: var(--page);
		cursor: pointer;

		&::after {
			content: '';
			position: absolute;
			inset: 0;
		}

		&:checked {
			position: absolute;
			opacity: 0;
		}
	}

	li:has(input:hover) {
		border-color: var(--accent);
	}

	li:has(:focus-visible) {
		outline: 3px solid var(--accent);
		outline-offset: 2px;
	}

	strong {
		display: none;
		writing-mode: vertical-rl;
		rotate: 180deg;
		white-space: nowrap;
		letter-spacing: -0.02em;

		@container (width >= 36em) {
			writing-mode: initial;
			rotate: none;
		}
	}

	&:has([value='0']:checked) .BookingCalendar__lead--0,
	&:has([value='1']:checked) .BookingCalendar__lead--1,
	&:has([value='2']:checked) .BookingCalendar__lead--2,
	&:has([value='3']:checked) .BookingCalendar__lead--3,
	&:has([value='4']:checked) .BookingCalendar__lead--4 {
		--day: var(--line);

		border-style: dashed;
		border-color: var(--muted);

		@media (forced-colors: active) {
			--day: Canvas;

			border-width: 3px;
		}
	}

	&:has([value='0']:checked) .BookingCalendar__visit--0,
	&:has([value='1']:checked) .BookingCalendar__visit--1,
	&:has([value='2']:checked) .BookingCalendar__visit--2,
	&:has([value='3']:checked) .BookingCalendar__visit--3,
	&:has([value='4']:checked) .BookingCalendar__visit--4 {
		--day: var(--accent);

		color: var(--page);

		&:has(:checked) .BookingCalendar__lab,
		&:not(:has(:checked)) strong:not(.BookingCalendar__lab) {
			display: block;
		}
	}

	&:has([value='0']:checked) .BookingCalendar__outcome--0,
	&:has([value='1']:checked) .BookingCalendar__outcome--1,
	&:has([value='2']:checked) .BookingCalendar__outcome--2,
	&:has([value='3']:checked) .BookingCalendar__outcome--3,
	&:has([value='4']:checked) .BookingCalendar__outcome--4 {
		display: block;
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
		margin-top: 0.75rem;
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

.BookingCalendar__outcome {
	display: none;
	font-weight: 700;
}

.BookingCalendar__lead {
	--day: var(--line);

	.BookingCalendar &::before {
		border: 1px dashed var(--muted);

		@media (forced-colors: active) {
			--day: Canvas;

			border-width: 3px;
		}
	}
}

.BookingCalendar__closed {
	--day: repeating-linear-gradient(135deg, transparent 0 5px, var(--line) 5px 6px);
}

/* High contrast modes replace all colours, so set the ones that carry meaning. */
@media (forced-colors: active) {
	.BookingCalendar li,
	.BookingCalendar ul li::before {
		--line: GrayText;
		--accent: Highlight;
		--page: HighlightText;
		--muted: CanvasText;

		forced-color-adjust: none;
	}

	.BookingCalendar input {
		border-color: CanvasText;
		background-color: Canvas;
	}
}
</style>
