import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { SAVE_RESULT } from '../progress/progressStorage'
import GameProgressContext from '../progress/useGameProgress'
import RoomsPage from './RoomsPage'

function getResetButton(saveResult) {
  const progress = {
    saveResult,
    isRoomUnlocked: () => true,
    isSolved: () => false,
    solve: () => {},
    reset: () => {},
  }

  const markup = renderToStaticMarkup(
    <MemoryRouter>
      <GameProgressContext.Provider value={progress}>
        <RoomsPage />
      </GameProgressContext.Provider>
    </MemoryRouter>,
  )

  return markup.match(/<button[^>]*>Reset progress<\/button>/)[0]
}

describe('Reset progress button', () => {
  it.each(Object.values(SAVE_RESULT))(
    'can be used when the save result is "%s"',
    (saveResult) => {
      expect(getResetButton(saveResult)).not.toContain('disabled')
    },
  )
})
