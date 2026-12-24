<script lang="ts">
	import { experience, type experienceType } from '$lib/data';
	import { Asterisk } from '@lucide/svelte';
	import SvelteSeo from 'svelte-seo';

	function inlineParts({ info: { text }, links = [] }: experienceType['infoList'][number]) {
		const parts: { text: string; href?: string }[] = [];
		let start = 0;
		while (start < text.length) {
			let next = text.length;
			let match;
			for (const link of links) {
				if (!link.word) continue;
				const index = text.indexOf(link.word, start);
				if (index >= 0 && index < next) {
					next = index;
					match = link;
				}
			}
			if (next > start) parts.push({ text: text.slice(start, next) });
			if (!match) break;
			parts.push({ text: match.word, href: match.link });
			start = next + match.word.length;
		}
		return parts;
	}
</script>

<SvelteSeo
	title="Experience | Lukas Jääger"
	description="Experience page for Lukas Jääger's portfolio, where are listed all of his experience in coding and work"
	keywords="portfolio, dev, lukas, jaager, coding"
/>

<h2 class="text-xl font-medium text-(--headings) md:text-2xl">Experience</h2>
{#each experience as exp (exp.id)}
	<div class="flex flex-col items-start justify-start gap-2 text-base md:text-lg 2xl:text-xl">
		<p class="font-semibold text-(--gray-text)">{exp.header}</p>
		{#each exp.infoList as item (item.info.text)}
			<div class="ml-4 flex items-start justify-start gap-2">
				<Asterisk class="min-w-6 pt-1" />
				<p>
					{#each inlineParts(item) as part, i (i)}
						{#if part.href}
							<a
								class="text-(--purple-text) transition hover:text-(--purple-hover)"
								target="_blank"
								href={part.href}>{part.text}</a
							>
						{:else}
							{part.text}
						{/if}
					{/each}
				</p>
			</div>
		{/each}
	</div>
{/each}
