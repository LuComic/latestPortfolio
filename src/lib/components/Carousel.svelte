<script lang="ts">
	let { pics }: { pics: string[] } = $props();
	import { ChevronLeft, ChevronRight, X, Maximize, Minimize } from '@lucide/svelte';

	let imageCounter = $state(0);
	let fullScreen = $state(false);

	$effect(() => {
		if (fullScreen) {
			const previousOverflow = document.body.style.overflow;
			document.body.style.overflow = 'hidden';

			const handleKeyDown = (e: KeyboardEvent) => {
				switch (e.key) {
					case 'Escape':
						fullScreen = false;
						break;
					case 'ArrowLeft':
						handlePrevPic();
						break;
					case 'ArrowRight':
						handleNextPic();
						break;
				}
			};

			document.addEventListener('keydown', handleKeyDown);

			return () => {
				document.removeEventListener('keydown', handleKeyDown);
				document.body.style.overflow = previousOverflow;
			};
		}
	});

	// [0, 1, 2] => 3
	const handleNextPic = () => {
		if (imageCounter !== pics.length - 1) {
			imageCounter++;
		} else {
			imageCounter = 0;
		}
	};

	const handlePrevPic = () => {
		if (imageCounter !== 0) {
			imageCounter = imageCounter - 1;
		} else {
			imageCounter = pics.length - 1;
		}
	};
</script>

<!--Move back and forth toggle snippet-->
{#snippet moveButtons(small: boolean)}
	<div class="mt-2 flex items-center justify-center gap-2">
		<button
			class="transiton cursor-pointer outline-none select-none hover:text-(--purple-text)"
			onclick={handlePrevPic}
		>
			<ChevronLeft />
		</button>
		<button
			class="transiton cursor-pointer outline-none select-none hover:text-(--purple-text)"
			onclick={handleNextPic}
		>
			<ChevronRight />
		</button>
		{#if small}
			<button
				class="transiton hidden cursor-pointer outline-none select-none hover:text-(--purple-text) lg:inline"
				onclick={() => (fullScreen = true)}
			>
				<Maximize />
			</button>
		{:else}
			<button
				class="transiton cursor-pointer outline-none select-none hover:text-(--purple-text)"
				onclick={() => (fullScreen = false)}
			>
				<Minimize />
			</button>
		{/if}
	</div>
{/snippet}

<!--Fullscreen image-->
{#if fullScreen}
	<div
		class="fixed inset-0 z-30 flex items-center justify-center bg-black/25 px-2 backdrop-blur-xs"
	>
		<button
			aria-label="Close image viewer"
			tabindex="-1"
			class="absolute inset-0"
			onclick={() => (fullScreen = false)}
		></button>
		<button
			aria-label="Close image viewer"
			class="fixed top-5 right-5 cursor-pointer text-(--headings) transition hover:text-(--purple-text)"
			onclick={() => (fullScreen = false)}
		>
			<X />
		</button>
		<div
			class="pointer-events-none relative flex flex-col items-center justify-center gap-2 [&_button]:pointer-events-auto"
		>
			<img
				src={pics[imageCounter]}
				alt="project pic"
				class="pointer-events-auto max-h-[72dvh] w-[60vw] object-contain"
			/>
			{@render moveButtons(false)}
		</div>
	</div>
{/if}

<div class="h-auto w-full flex-col items-center justify-center pt-1 lg:w-2/3">
	<div class="relative">
		<img src={pics[imageCounter]} alt="project pic" class="h-auto w-full object-contain" />
		<button
			aria-label="Enlarge project image"
			class="absolute inset-0 hidden cursor-pointer lg:block"
			onclick={() => (fullScreen = true)}
		></button>
	</div>
	{@render moveButtons(true)}
</div>
