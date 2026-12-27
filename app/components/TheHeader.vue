<template>
	<header class="TheHeader l-wrapper">
		<a href="/" class="TheHeader__name">{{ authorName }}</a>
		<nav aria-label="Main">
			<ul>
				<li><a href="/#work">Work</a></li>
				<li><a href="/#experience">Experience</a></li>
				<li><a href="/#contact">Contact</a></li>
			</ul>
		</nav>
	</header>
</template>

<style>
.TheHeader {
	display: flex;
	flex-wrap: wrap;
	align-items: baseline;
	justify-content: space-between;
	gap: 0 2rem;
	padding-block: 1.25rem;

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.5rem;
	}

	a {
		display: inline-block;
		padding-block: 0.5rem;
		text-decoration: none;

		&:hover {
			text-decoration: underline;
			text-decoration-thickness: 2px;
		}
	}

	@media print {
		nav {
			display: none;
		}
	}
}

.TheHeader__name {
	font-weight: 700;
}
</style>
