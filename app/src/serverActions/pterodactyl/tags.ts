import { createServerFn } from '@tanstack/react-start'
import { ptero } from './client'

/**
 * Pterodactyl 2.0 replaced nests with tags.
 *
 * The `/api/application/nests*` endpoints were removed and now return 404. Use
 * the tag and egg endpoints instead:
 *
 *   1.x                                         2.0
 *   GET /api/application/nests                  GET /api/application/tags
 *   GET /api/application/nests/{nest}           GET /api/application/tags/{tag}
 *   GET /api/application/nests/{nest}/eggs      GET /api/application/eggs?filter[tag]={slug}
 *   GET /api/application/nests/{nest}/eggs/{egg} GET /api/application/eggs/{egg}
 *
 * When the upgrade converts a nest into a tag, the tag keeps the nest id in
 * `legacy_nest_id`, which lets us keep resolving stored nest ids.
 */
export type PteroTag = {
  id: number
  name: string
  slug: string
  color?: string | null
  legacyNestId?: number | null
}

export type PteroEggSummary = {
  id: number
  name: string
  description?: string | null
  dockerImage?: string | null
}

function mapTag(tag: any): PteroTag {
  return {
    id: tag.id,
    name: tag.name,
    slug: tag.slug,
    color: tag.color ?? null,
    legacyNestId: tag.legacy_nest_id ?? null,
  }
}

async function fetchTags(): Promise<PteroTag[]> {
  const res = await ptero.get('/application/tags', {
    params: { per_page: 100 },
  })
  return (res.data?.data ?? []).map((tag: any) => mapTag(tag.attributes ?? {}))
}

export const getPteroTags = createServerFn({ method: 'GET' }).handler(async () => {
  return fetchTags()
})

/**
 * List the eggs grouped under a tag. `filter[tag]` takes the tag **slug**, not
 * its id, so a stored tag id (or legacy nest id) is resolved first.
 */
export const getPteroEggs = createServerFn({ method: 'GET' })
  .validator((data: any) => ({
    tagSlug: typeof data?.tagSlug === 'string' && data.tagSlug ? data.tagSlug : undefined,
    tagId: data?.tagId != null && data.tagId !== '' ? Number(data.tagId) : undefined,
    nestId: data?.nestId != null && data.nestId !== '' ? Number(data.nestId) : undefined,
  }))
  .handler(async ({ data }): Promise<PteroEggSummary[]> => {
    let slug = data.tagSlug

    if (!slug && (data.tagId != null || data.nestId != null)) {
      const tags = await fetchTags()
      const match = tags.find((tag) =>
        data.tagId != null ? tag.id === data.tagId : tag.legacyNestId === data.nestId,
      )
      slug = match?.slug
    }

    const params: Record<string, string | number> = { per_page: 100 }
    if (slug) params['filter[tag]'] = slug

    const res = await ptero.get('/application/eggs', { params })
    return (res.data?.data ?? []).map((egg: any) => {
      const attrs = egg.attributes ?? {}
      return {
        id: attrs.id,
        name: attrs.name,
        description: attrs.description ?? null,
        dockerImage: attrs.docker_image ?? null,
      }
    })
  })
