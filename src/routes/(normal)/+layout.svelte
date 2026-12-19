<script lang="ts">
	import './layout.css';
	import { afterNavigate } from '$app/navigation';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import WorkhalPopUp from '$lib/components/WorkhalPopUp.svelte';
	import { page } from '$app/state';
	import { thoughtsExpanded } from '$lib/thoughtState.svelte';

	let { children } = $props();

	let container: HTMLDivElement;
	let scroll: number = $state(0);
	let height: number = $state(0);

	const registerScroll = () => {
		scroll = container.scrollTop;
	};

	const measure = () => {
		height = container.scrollHeight - container.clientHeight;
	};

	afterNavigate(({ to }) => {
		if (to?.url.hash) return;
		container.scrollTo(0, 0);
		registerScroll();
		measure();
	});

	let percent = $derived(height > 0 ? Math.max(0, Math.min(100, (scroll / height) * 100)) : 0);

	const thoughtBigScreen = $derived(
		thoughtsExpanded.open && page.url.pathname.includes('/thoughts/')
	);
</script>

<svelte:head>
	<meta property="og:site_name" content="Lukas Jääger" />
	<link rel="icon" href="/favicon.ico" sizes="any" />
	<link rel="icon" href="/icon.png" type="image/png" sizes="512x512" />
</svelte:head>
<WorkhalPopUp />

<div class="scrollable flex h-dvh w-screen flex-col items-center justify-center">
	<div
		class={`flex h-full w-full flex-col items-start justify-start overflow-scroll px-4 pb-4 lg:grid ${!thoughtBigScreen ? 'grid-cols-5 lg:h-2/3 lg:max-w-3/4 lg:p-0 xl:max-w-2/3' : 'grid-cols-6'}`}
		bind:this={container}
		onscroll={() => {
			registerScroll();
			measure();
		}}
	>
		<Sidebar {percent} {thoughtBigScreen} />
		<div
			class={`flex h-full w-full flex-col items-start justify-start gap-2 border-dashed border-(--gray-text) lg:border-l-2 lg:pl-4 ${thoughtBigScreen ? 'lg:col-span-5' : 'lg:col-span-4'}`}
		>
			{#if !page.url.pathname.includes('/thoughts/')}
				<a
					href="/"
					class="name-header w-full bg-(--background) pt-4 pb-2 text-3xl text-(--headings) lg:mb-4 lg:py-0 lg:text-4xl"
				>
					<h1>
						Lukas Jääger <span class="pr-8 text-(--gray-text)">Developer & Designer</span>
					</h1>
				</a>
			{:else}
				<div
					class={`fixed top-0 left-0 z-20 h-1 bg-(--purple-text)/65 lg:sticky ${thoughtBigScreen ? 'lg:hidden' : ''}`}
					style={`width: ${percent}%`}
				></div>
			{/if}
			<div
				class="relative flex flex-col items-start justify-start gap-6"
				class:w-full={page.route.id === '/(normal)/colors'}
			>
				{@render children()}
				<div
					class="pointer-events-none sticky -bottom-4 left-0 h-30 w-full bg-linear-to-t from-(--background) to-transparent"
				></div>
			</div>
		</div>
	</div>
</div>

<style>
	.name-header {
		font-family: 'Safiro', serif;
		font-weight: 700;
	}

	.scrollable {
		scrollbar-width: thin;
		scrollbar-color: gray transparent;
	}
</style>
