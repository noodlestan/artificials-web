import type { CollectionEntry } from 'astro:content';
import type {
	ConstantDeclaration,
	FunctionDeclaration,
	TypeDeclaration,
} from '@purrception/lang-ts';
import {
	getEntityConstants,
	getEntityFunctions,
	getEntityTypes,
	type PurrfilesEntityData,
} from '@noodlestan/purrfiles-entities';

import { entityHref, packageParts } from './routes';

type PartData = {
	functions: string[];
	symbols: {
		imported?: Record<string, unknown>;
		declared: Record<string, unknown>;
	};
};

export interface ConstructPart {
	kind: string;
	label: string;
	functions: FunctionDeclaration[];
	types: TypeDeclaration[];
	constants: ConstantDeclaration[];
}

export interface EntityPageProps {
	entry: CollectionEntry<'entities'>;
	kind: string;
	subEntities: { href: string; label: string }[];
	functions: FunctionDeclaration[];
	types: TypeDeclaration[];
	constants: ConstantDeclaration[];
	parts: ConstructPart[];
}

export interface EntityPagePath {
	depth: number;
	segments: string[];
	namespace: string;
	pkgName: string;
	props: EntityPageProps;
}

const warnedUnroutable = new Set<string>();

/**
 * Builds page props for every module/construct entry. Route files map these
 * onto fixed-depth params (`[mod]` for depth-1 names, `[parent]/[mod]` for
 * depth-2 qualified names) — no rest parameters, so nested routes can still
 * be added under either branch later. Names deeper than 2 are excluded with
 * a loud warning rather than silently dropped.
 */
export function getEntityPagePaths(
	pages: CollectionEntry<'entities'>[],
	all: CollectionEntry<'entities'>[],
): EntityPagePath[] {
	const PART_ORDER = [
		{ kind: 'factory', label: 'Factory' },
		{ kind: 'parser', label: 'Parser' },
		{ kind: 'serializer', label: 'Serializer' },
	] as const;

	return pages.map(entry => {
		const { namespace, name: pkgName } = packageParts(entry.data.package);
		const mod = entry.data.name;
		const segments = mod.split('/').filter(Boolean);
		const kind = entry.data.type;

		if (segments.length > 2 && !warnedUnroutable.has(mod)) {
			warnedUnroutable.add(mod);
			console.warn(
				`entityPages: no route for entity name deeper than 2 segments: ${entry.data.package} ${mod} (${segments.length} segments)`,
			);
		}

		// The canonical helpers filter on `kind`, so functions never leak into
		// the types list. The cast bridges the zod-validated entry data onto the
		// entity shape they expect.
		const entity = entry.data as unknown as PurrfilesEntityData;
		const functions = getEntityFunctions(entity, entity.functions) as FunctionDeclaration[];
		const types = getEntityTypes(entity) as TypeDeclaration[];
		const constants = getEntityConstants(entity) as ConstantDeclaration[];

		const subEntities =
			kind === 'module'
				? all
						.filter(candidate => candidate.data.module === mod && candidate.data.type !== 'module')
						.map(candidate => ({
							href: entityHref(entry.data.package, candidate.data.name),
							label: `${candidate.data.type}: ${candidate.data.name}`,
						}))
				: [];

		const partData = (entry.data as { parts?: Record<string, PartData> }).parts ?? {};
		const parts: ConstructPart[] =
			kind === 'construct'
				? PART_ORDER.flatMap(({ kind: partKind, label }) => {
						const part = partData[partKind];
						if (!part) {
							return [];
						}
						const partEntity = {
							functions: part.functions,
							symbols: part.symbols,
						} as unknown as PurrfilesEntityData;
						return [
							{
								kind: partKind,
								label,
								functions: getEntityFunctions(partEntity, part.functions) as FunctionDeclaration[],
								types: getEntityTypes(partEntity) as TypeDeclaration[],
								constants: getEntityConstants(partEntity) as ConstantDeclaration[],
							},
						];
					})
				: [];

		return {
			depth: segments.length,
			segments,
			namespace,
			pkgName,
			props: { entry, kind, subEntities, functions, types, constants, parts },
		};
	});
}
