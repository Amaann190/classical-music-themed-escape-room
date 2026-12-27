import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import PianoScalesPuzzle from './PianoScalesPuzzle'

it('names all eight positions for screen readers and keeps the look', () => {
  const html = renderToStaticMarkup(<PianoScalesPuzzle />)
  expect(html).toContain('role="img"')
  expect(html).toContain(
    'aria-label="Eight notes in a row: blank, blank, E, F, blank, blank, B, C"',
  )
  expect(html).toContain('>_ _ E F _ _ B C</div>')
})
