<h1 class="mb-6 text-2xl font-semibold">Skills and categories</h1>

<div class="grid gap-10 md:grid-cols-2">
	<section>
		<h2 class="mb-2 font-semibold">AI skills</h2>
		<form method="POST" action="?/addSkill" class="mb-4 flex gap-2">
			<input name="name" class="input" placeholder="New skill" required />
			<button class="btn">Add</button>
		</form>
		<table class="table">
			<tbody>
				<tr><td class="opacity-60">No skills.</td></tr>
			</tbody>
		</table>
	</section>

	<section>
		<h2 class="mb-2 font-semibold">Service categories</h2>
		<form method="POST" action="?/addCategory" class="mb-4 flex gap-2">
			<input name="name" class="input" placeholder="New category" required />
			<button class="btn">Add</button>
		</form>
		<table class="table">
			<tbody>
				<tr><td class="opacity-60">No categories.</td></tr>
			</tbody>
		</table>
	</section>
</div>
