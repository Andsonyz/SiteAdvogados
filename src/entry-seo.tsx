import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { site } from './data/site'
export function pages() {
  return [{ path: '/', title: site.seo.title, description: site.seo.description }, ...site.services.map(service => ({ path: `/${service.slug}`, title: `${service.shortTitle} | ${site.professional.name}`, description: service.description })), { path: '/404', title: `Página não encontrada | ${site.professional.name}`, description: 'Esta página não existe.' }].map(page => ({ ...page, title: `Demonstração de site | ${page.title}`, render: () => renderToString(createElement(StaticRouter, { location: page.path }, createElement(App))) }))
}
