import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export async function renderPage(path) {
  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  )
  prelude.setEncoding('utf8')
  let html = ''
  for await (const chunk of prelude) html += chunk
  return html
}
