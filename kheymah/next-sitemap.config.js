/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://kheymah.com',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { 
        userAgent: '*', 
        disallow: [
          '/admin', 
          '/api', 
          '/dashboard', 
          '/register', 
          '/not-found', 
          '/login',
          '/checkout',
          '/after-sales-service',
          '/contact-management',
          '/contactus',
          '/customer-service',
          '/faq',
          '/installation-team',
          '/pre-implementation-advice',
          '/pre-purchase-consultation',
          '/price-estimation',
          '/sales-contact',
          '/supply-cooperation'
        ] 
      },
    ],
    additionalSitemaps: [
      `${process.env.SITE_URL || 'https://kheymah.com'}/sitemap.xml`,
      `${process.env.SITE_URL || 'https://kheymah.com'}/server-sitemap.xml`
    ],
  },
  exclude: [
    '/admin*', 
    '/api*', 
    '/dashboard*', 
    '/404', 
    '/500', 
    '/account*',
    '/login*',
    '/register*',
    '/checkout*',
    '/after-sales-service*',
    '/contact-management*',
    '/contactus*',
    '/customer-service*',
    '/faq*',
    '/installation-team*',
    '/pre-implementation-advice*',
    '/pre-purchase-consultation*',
    '/price-estimation*',
    '/sales-contact*',
    '/supply-cooperation*',
    '/not-found*'
  ],
  additionalPaths: async (config) => {
    const [productsRes, projectsRes, categoriesRes, blogsRes] = await Promise.all([
      fetch('https://admin.kheymah.com/api/v1/products'),
      fetch('https://admin.kheymah.com/api/v1/project-categories'),
      fetch('https://admin.kheymah.com/api/v1/categories'),
      fetch('https://admin.kheymah.com/api/v1/blogs')
    ]);

    const [productsData, projectsData, categoriesData, blogsData] = await Promise.all([
      productsRes.json(),
      projectsRes.json(),
      categoriesRes.json(),
      blogsRes.json().catch(() => null)
    ]);

    const productPaths = productsData?.result?.data?.map(product => ({
      loc: `/products/${product.slug}`,
      lastmod: product.updated_at || new Date().toISOString(),
      changefreq: 'weekly',
      priority: 0.8,
      images: product.images?.map(img => ({ loc: img.url })) || [],
    })) || [];
    
    const projectPaths = projectsData?.result?.map(project => ({
      loc: `/projects/${project.id}`,
      lastmod: project.updated_at || new Date().toISOString(),
      changefreq: 'weekly',
      priority: 0.8,
      images: project.images?.map(img => ({ loc: img.url })) || [],
    })) || [];
    
    const categoryPaths = categoriesData?.result?.data?.map(category => ({
      loc: `/categories/${category.slug}`,
      lastmod: category.updated_at || new Date().toISOString(),
      changefreq: 'monthly',
      priority: 0.6,
    })) || [];

    const blogPaths = blogsData?.result?.data?.map(blog => ({
      loc: `/blog/${blog.slug}`,
      lastmod: blog.updated_at || new Date().toISOString(),
      changefreq: 'weekly',
      priority: 0.7,
    })) || [];

    const staticPaths = [
      {
        loc: '/aboutus',
        lastmod: new Date().toISOString(),
        changefreq: 'monthly',
        priority: 0.5,
      },
      {
        loc: '/',
        lastmod: new Date().toISOString(),
        changefreq: 'daily',
        priority: 1.0,
      },
      {
        loc: '/products',
        lastmod: new Date().toISOString(),
        changefreq: 'weekly',
        priority: 0.9,
      },
      {
        loc: '/projects',
        lastmod: new Date().toISOString(),
        changefreq: 'weekly',
        priority: 0.8,
      },
      {
        loc: '/blog',
        lastmod: new Date().toISOString(),
        changefreq: 'weekly',
        priority: 0.7,
      },
      {
        loc: '/categories',
        lastmod: new Date().toISOString(),
        changefreq: 'monthly',
        priority: 0.6,
      },
    ];

    return [...staticPaths, ...productPaths, ...projectPaths, ...categoryPaths, ...blogPaths];
  },
}