import { HeadConfig, defineConfig } from 'vitepress'
import { monoContainerPlugin } from './plugins/mono_container.ts'
import { alignContainerPlugin } from './plugins/align_container.ts'
import svgLoader from 'vite-svg-loader'

const title = 'Goyave'
const description = 'The enterprise Golang REST API framework'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: title,
  description: description,
  srcDir: 'src',

	vite: {
		plugins: [svgLoader()]
	},

  markdown: {
    config: (md) => {
      md.use(monoContainerPlugin)
      md.use(alignContainerPlugin)
    },
		image: {
      lazyLoad: true
    },
		theme: {
			dark: 'dark-plus',
			light: 'dark-plus',
		}
  },

  head: [
    ['link', { rel: 'icon', type: "image/svg+xml", sizes: "any", href: `/goyave.svg` }],
    ['link', { rel: 'icon', type: "image/png", sizes: "16x16", href: `/goyave_16.png` }],
    ['link', { rel: 'icon', type: "image/png", sizes: "32x32", href: `/goyave_32.png` }],
    ['link', { rel: 'icon', type: "image/png", sizes: "64x64", href: `/goyave_64.png` }],
    ['link', { rel: 'icon', type: "image/png", sizes: "128x128", href: `/goyave_128.png` }],
    ['link', { rel: 'icon', type: "image/png", sizes: "256x256", href: `/goyave_256.png` }],
    ['link', { rel: 'icon', type: "image/png", sizes: "512x512", href: `/goyave_512.png` }],
    // Handled in each page
    // ['meta', { property: 'twitter:title', content: title }],
    ['meta', { property: 'twitter:description', content: description }],
    ['meta', { property: 'twitter:image:src', content: `https://goyave.dev/goyave_banner.png` }],
    ['meta', { property: 'twitter:card', content: 'summary_large_image' }],
    // Handled in each page
    // ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:image', content: `https://goyave.dev/goyave_banner.png` }],
    ['meta', { property: 'og:site_name', content: title }],
  ],

  sitemap: {
    hostname: 'https://goyave.dev',
    transformItems: (items) => items.filter((item) => !/^v\d+\//.test(item.url)), // Keep only latest version in the sitemap
  },

  transformHead: ({ pageData }) => {
    const head: HeadConfig[] = []

    const title = pageData.frontmatter.title ? pageData.frontmatter.title + ' | Goyave' : 'Goyave'
    const desc = pageData.frontmatter.description || description

    head.push(['meta', { property: 'og:title', content: title }])
    head.push(['meta', { property: 'og:description',  content: desc }])
    head.push(['meta', { property: 'twitter:title', content: title }])
    head.push(['meta', { property: 'twitter:description', content: desc }])
    head.push(['meta', { name: 'title', content: title }])

    head.push(['meta', { name: 'docsearch:version', content: pageData.relativePath.match(/^(v\d+)\//)?.[1] ?? 'v6' }])

    return head
  },

  themeConfig: {

    logo: '/goyave.svg',

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'pkg.go.dev', link: 'https://pkg.go.dev/goyave.dev/goyave/v5' },
      {
        component: 'VersionDropdown',
        props: {
          items: [
            { text: 'v6', link: '/introduction', activeMatch: '^/(?!v5/)' },
            { text: 'v5', link: '/v5/introduction', activeMatch: '^/v5/' },
          ]
        }
      },
    ],

    sidebar: {
      "/": [
        {
          text: "Prologue",
          items: [
            { text: 'Introduction', link: '/introduction' },
            { text: 'Changelog', link: '/changelog' },
            { text: 'Upgrade guide', link: '/upgrade-guide' },
            { text: 'Contributing', link: '/contributing' },
          ]
        },
        {
          text: 'Getting started',
          items: [
            { text: 'Installation', link: '/getting-started/installation' },
            { text: 'Configuration', link: '/getting-started/configuration' },
            { text: 'Architecture', link: '/getting-started/architecture' },
            { text: 'Deployment', link: '/getting-started/deployment' },
          ]
        },
        {
          text: 'Basics',
          items: [
            { text: 'Server', link: '/basics/server' },
            { text: 'Routing', link: '/basics/routing' },
            { text: 'Controllers', link: '/basics/controllers' },
            { text: 'Response', link: '/basics/response' },
            { text: 'Middleware', link: '/basics/middleware' },
            { text: 'Database', link: '/basics/database' },
            { text: 'Services', link: '/basics/services' },
            { text: 'Repositories', link: '/basics/repositories' },
            { text: 'Validation', link: '/basics/validation' },
          ]
        },
        {
          text: 'Advanced',
          items: [
            { text: 'DTO and model mapping', link: '/advanced/dto-and-model-mapping' },
            { text: 'Error handling', link: '/advanced/error-handling' },
            { text: 'Status handlers', link: '/advanced/status-handlers' },
            { text: 'Logging', link: '/advanced/logging' },
            { text: 'Authentication', link: '/advanced/authentication' },
            { text: 'Localization', link: '/advanced/localization' },
            { text: 'Transactions', link: '/advanced/transactions' },
            { text: 'Testing', link: '/advanced/testing' },
            { text: 'CORS', link: '/advanced/cors' },
            { text: 'File systems', link: '/advanced/file-systems' },
            { text: 'Websockets', link: '/advanced/websockets' },
          ]
        },
        {
          text: 'Libraries',
          items: [
            { text: 'Filter', link: '/libraries/filter' },
            { text: 'Auth0 authenticator', link: '/libraries/auth0' },
          ]
        }
      ],
      "/v5/": [
        {
          text: "Prologue",
          items: [
            { text: 'Introduction', link: '/v5/introduction' },
            { text: 'Changelog', link: '/v5/changelog' },
            { text: 'Upgrade guide', link: '/v5/upgrade-guide' },
            { text: 'Contributing', link: '/v5/contributing' },
          ]
        },
        {
          text: 'Getting started',
          items: [
            { text: 'Installation', link: '/v5/getting-started/installation' },
            { text: 'Configuration', link: '/v5/getting-started/configuration' },
            { text: 'Architecture', link: '/v5/getting-started/architecture' },
            { text: 'Deployment', link: '/v5/getting-started/deployment' },
          ]
        },
        {
          text: 'Basics',
          items: [
            { text: 'Server', link: '/v5/basics/server' },
            { text: 'Routing', link: '/v5/basics/routing' },
            { text: 'Controllers', link: '/v5/basics/controllers' },
            { text: 'Response', link: '/v5/basics/response' },
            { text: 'Middleware', link: '/v5/basics/middleware' },
            { text: 'Database', link: '/v5/basics/database' },
            { text: 'Services', link: '/v5/basics/services' },
            { text: 'Repositories', link: '/v5/basics/repositories' },
            { text: 'Validation', link: '/v5/basics/validation' },
          ]
        },
        {
          text: 'Advanced',
          items: [
            { text: 'DTO and model mapping', link: '/v5/advanced/dto-and-model-mapping' },
            { text: 'Error handling', link: '/v5/advanced/error-handling' },
            { text: 'Status handlers', link: '/v5/advanced/status-handlers' },
            { text: 'Logging', link: '/v5/advanced/logging' },
            { text: 'Authentication', link: '/v5/advanced/authentication' },
            { text: 'Localization', link: '/v5/advanced/localization' },
            { text: 'Transactions', link: '/v5/advanced/transactions' },
            { text: 'Testing', link: '/v5/advanced/testing' },
            { text: 'CORS', link: '/v5/advanced/cors' },
            { text: 'File systems', link: '/v5/advanced/file-systems' },
            { text: 'Websockets', link: '/v5/advanced/websockets' },
          ]
        },
        {
          text: 'Libraries',
          items: [
            { text: 'Filter', link: '/v5/libraries/filter' },
            { text: 'Auth0 authenticator', link: '/v5/libraries/auth0' },
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/go-goyave' },
      { icon: 'discord', link: 'https://discord.gg/mfemDMc' }
    ],

    search: {
      provider: 'algolia',
      options: {
        appId: 'VC27MERM2G',
        apiKey: '1e317c1609e981ea87b837780b98204e',
        indexName: 'goyave',
        transformSearchClient: (searchClient: any) => ({
          ...searchClient,
          search: (params: any) => {
            const version = location.pathname.match(/^\/(v\d+)\//)?.[1] ?? 'v6'
            const addVersion = (request: any) => ({
              ...request,
              facetFilters: [...[request.facetFilters ?? []].flat(), `version:${version}`],
            })
            return searchClient.search(
              Array.isArray(params) ? params.map(addVersion) : { ...params, requests: params.requests.map(addVersion) }
            )
          },
        }),
      }
    },

		notFound: {
			quote: 'The page you are looking for does not exist.'
		},

    editLink: {
      pattern: 'https://github.com/go-goyave/goyave.dev/edit/master/src/:path',
      text: 'Suggest changes to this page'
    },
  }
})
