<h1 class="mb-4 text-2xl font-semibold">Post a project</h1>

<form method="POST" class="max-w-lg">
	<fieldset class="fieldset rounded-box border border-base-300 p-4">
		<label class="label" for="title">Title</label>
		<input id="title" name="title" class="input w-full" required />

		<div class="grid grid-cols-2 gap-4">
			<div>
				<label class="label" for="budget">Budget</label>
				<input
					id="budget"
					name="budget"
					type="number"
					min="0"
					step="0.01"
					class="input w-full"
					required
				/>
			</div>
			<div>
				<label class="label" for="deadline">Deadline</label>
				<input id="deadline" name="deadline" type="date" class="input w-full" required />
			</div>
		</div>

		<label class="label" for="category">AI category</label>
		<select id="category" name="category" class="select w-full" required>
			<option>ML</option>
			<option>NLP</option>
			<option>CV</option>
		</select>

		<label class="label" for="skills">Required skills</label>
		<input id="skills" name="skills" class="input w-full" placeholder="Python, TensorFlow" />

		<label class="label" for="requirements">Requirements</label>
		<textarea id="requirements" name="requirements" class="textarea w-full" rows="6"></textarea>

		<button class="btn mt-4 btn-primary">Post project</button>
	</fieldset>
</form>
