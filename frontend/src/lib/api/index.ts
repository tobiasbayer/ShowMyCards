/**
 * API module barrel export
 *
 * Re-exports the API error type and all resource modules.
 *
 * @example
 * ```ts
 * import { rulesApi } from '#lib/api/index.ts';
 *
 * const rules = await rulesApi.list();
 * ```
 */

export { ApiError } from './client';
export * from './resources';
