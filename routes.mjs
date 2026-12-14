// GitHub Pages serves deep links directly, including when shared with a crawler.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Markdown from 'react-markdown'
import gfm from 'remark-gfm'

const html = readFileSync('dist/index.html', 'utf8')
const origin = 'https://agentanycast.io'
// Keep an entry point for clients without JavaScript.
writeFileSync('dist/index.html', html.replace('<div id="root"></div>',
  '<div id="root"><main class="prose mx-auto p-8"><h1>Connect agents. Keep work on track.</h1><p>Explore partner agreements, task handoffs and job recovery.</p><a href="/docs/overview/">Read the documentation</a></main></div>'))
const urls = ['/']
const index = readFileSync('src/docs/index.ts', 'utf8')
const entries = [...index.matchAll(/slug: '([^']+)', title: '([^']+)'/g)]
if (!entries.length || entries.length !== index.split('?raw').length - 1) throw Error('Check documentation routes')
for (const [, slug, title] of entries) {
  const path = '/docs/' + slug
  const src = slug === 'integrations' ? slug + '/README' : slug
  const md = readFileSync('docs/' + src + '.md', 'utf8')
  const body = renderToStaticMarkup(createElement(Markdown, {remarkPlugins:[gfm], components:{
    a: ({href,children}) => createElement('a',{href:href?.includes('.md') && !href.startsWith('http') ? new URL(href,origin+'/docs/'+src+'.md').href.replace(/\.md(?=#|$)/,'').replace('/README','') : href},children)
  }}, md))
  const page = html.replaceAll(origin + '/', origin + path)
    .replaceAll('AgentAnycast | Connect agents and keep work on track', () => title.replaceAll('&','&amp;')+' | AgentAnycast')
    .replace('<div id="root"></div>', () => '<div id="root"><main class="prose mx-auto p-8">'+body+'</main></div>')
  mkdirSync('dist'+path,{recursive:true})
  writeFileSync('dist'+path+'/index.html',page)
  urls.push(path)
}
writeFileSync('dist/docs/index.html',readFileSync('dist/docs/overview/index.html'))
writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+origin+u+'</loc></url>').join('')+'</urlset>')
