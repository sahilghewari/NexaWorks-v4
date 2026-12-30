import { MetadataRoute } from 'next'
import { listPublishedPosts } from '@/lib/blog/posts'

// Only the CMS supplies real edit timestamps. Regenerating the sitemap does not change static pages.
export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPublishedPosts()
  const blog: MetadataRoute.Sitemap = [
    { url: 'https://mustercs.com/blog', changeFrequency: 'weekly', priority: 0.7 },
    ...posts.map((p) => ({
      url: `https://mustercs.com/blog/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
  return [
    ...blog,
    { url: 'https://mustercs.com/community' },
    { url: 'https://mustercs.com/integrations', changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://mustercs.com/tour', changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://mustercs.com/guides/attention-list' },
    {
      url: 'https://mustercs.com/tools/risk-check',
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: 'https://mustercs.com/use-cases',
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: 'https://mustercs.com/use-cases/renewal-risk',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/use-cases/renewal-forecast',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/use-cases/champion-gone-quiet',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/use-cases/declining-usage',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/use-cases/onboarding-stalled',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/use-cases/failed-payments',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/use-cases/expansion-signals',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/compare',
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: 'https://mustercs.com/compare/gainsight',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/compare/churnzero',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/compare/vitally',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/compare/planhat',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/compare/hubspot',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/compare/spreadsheets',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com',
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://mustercs.com/customer-success-ai',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://mustercs.com/customer-success-ai/churn-renewal-risk',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/customer-success-ai/health-score',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/customer-success-ai/meeting-prep',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/tools/health-score-back-tester',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://mustercs.com/about',
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/pricing',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://mustercs.com/roi-calculator',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/free-trial',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://mustercs.com/trial-terms',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://mustercs.com/security',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mustercs.com/faq',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/contact',
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: 'https://mustercs.com/signals',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://mustercs.com/signals/crm',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mustercs.com/signals/call-transcripts',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mustercs.com/signals/support-tickets',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mustercs.com/signals/product-usage',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mustercs.com/signals/billing-payments',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mustercs.com/signals/email-slack',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mustercs.com/signals/salesforce',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mustercs.com/blog/your-csm-has-80-accounts',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/guides/customer-health-score',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/guides/renewal-risk',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/guides/green-then-gone',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/compare/build-vs-buy-cs-platform',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/compare/signal-layer-vs-cs-platform',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/platforms/gainsight',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mustercs.com/terms',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://mustercs.com/privacy',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://mustercs.com/refund-policy',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://mustercs.com/cancellation-policy',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
