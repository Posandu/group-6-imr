import { fail } from '@sveltejs/kit';
import { sqlError } from '#lib/server/db.ts';
import {
	addCategory,
	addSkill,
	deleteCategory,
	deleteSkill,
	listCategoriesWithCounts,
	listSkills,
	renameCategory,
	renameSkill
} from '#lib/server/controllers/admin/skills.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [categories, skills] = await Promise.all([listCategoriesWithCounts(), listSkills()]);
	return { categories, skills };
};

async function save(run: () => Promise<unknown>, inUse: string, done: string) {
	try {
		await run();
		return { toast: done };
	} catch (err) {
		const n = sqlError(err);
		if (n === 2627 || n === 2601) return fail(400, { message: 'That name already exists' });
		if (n === 547) return fail(400, { message: inUse });
		throw err;
	}
}

const fields = async (request: Request) => {
	const form = await request.formData();
	return { id: Number(form.get('id')), name: String(form.get('name') ?? '').trim(), form };
};

export const actions: Actions = {
	addSkill: async ({ request }) => {
		const { name, form } = await fields(request);
		if (!name) return fail(400, { message: 'Enter a skill name' });
		return save(() => addSkill(name, Number(form.get('category'))), '', 'Skill added');
	},
	updateSkill: async ({ request }) => {
		const { id, name } = await fields(request);
		if (!name) return fail(400, { message: 'Enter a skill name' });
		return save(() => renameSkill(id, name), '', 'Skill renamed');
	},
	deleteSkill: async ({ request }) => {
		const { id } = await fields(request);
		return save(
			() => deleteSkill(id),
			'Freelancers or projects still use this skill',
			'Skill deleted'
		);
	},
	addCategory: async ({ request, locals }) => {
		const { name, form } = await fields(request);
		if (!name) return fail(400, { message: 'Enter a category name' });
		const description = String(form.get('description') ?? '').trim();
		return save(() => addCategory(name, description, locals.user!.id), '', 'Category added');
	},
	updateCategory: async ({ request }) => {
		const { id, name } = await fields(request);
		if (!name) return fail(400, { message: 'Enter a category name' });
		return save(() => renameCategory(id, name), '', 'Category renamed');
	},
	deleteCategory: async ({ request }) => {
		const { id } = await fields(request);
		return save(
			() => deleteCategory(id),
			'This category still has skills, services or projects',
			'Category deleted'
		);
	}
};
