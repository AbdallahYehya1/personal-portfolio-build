import type { MetadataRoute } from 'next'
import { caseStudies } from '@/lib/case-studies'
import { contentUpdatedAt, portraitUrl, siteUrl } from '@/lib/site'

// Images are listed with the page that shows them, so Google Images can match them to that page.
const paths: { path: string; priority: number; images?: string[] }[] = [
  { path: '', priority: 1, images: [portraitUrl] },
  { path: '/projects', priority: 0.8 },
  ...caseStudies.map(study => ({
    path: `/projects/${study.slug}`,
    priority: 0.7,
    images: study.image ? [`${siteUrl}${study.image.src}`] : undefined,
  })),
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(contentUpdatedAt)
  return paths.map(({ path, priority, images }) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority,
    ...(images ? { images } : {}),
  }))
}
