<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<h1>Watchlist</h1>
<p>Signed in as {data.user.email}</p>

<form method="post" action="?/add" use:enhance>
	<label>
		Movie title
		<input name="title" type="text" maxlength="500" required aria-label="Movie title" />
	</label>
	<button type="submit">Add</button>
</form>
{#if form?.message}
	<p style="color: red" role="alert">{form.message}</p>
{/if}

<h2>Your list</h2>
{#if data.items.length === 0}
	<p>No movies yet. Add a title above.</p>
{:else}
	<ul>
		{#each data.items as item (item.id)}
			<li>{item.title}</li>
		{/each}
	</ul>
{/if}

<form method="post" action="?/signOut" use:enhance>
	<button type="submit">Sign out</button>
</form>
