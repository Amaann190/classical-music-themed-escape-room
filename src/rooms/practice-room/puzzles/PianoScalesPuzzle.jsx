import styles from './PianoScalesPuzzle.module.css'

function PianoScalesPuzzle() {
  return (
    <div
      className={styles.pianoScalesPuzzle}
      role="img"
      aria-label="Eight notes in a row: blank, blank, E, F, blank, blank, B, C"
    >
      _ _ E F _ _ B C
    </div>
  )
}

export default PianoScalesPuzzle
