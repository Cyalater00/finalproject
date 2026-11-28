import { useState } from 'react'
import styles from './CommentForm.module.css'

function CommentForm({ onSubmit }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onSubmit(trimmed)
    setText('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="comment-input" className={styles.visuallyHidden}>
        Write a comment
      </label>
      <input
        id="comment-input"
        type="text"
        className={styles.input}
        placeholder="Share what you grew this season"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" className={styles.button} disabled={!text.trim()}>
        Post comment
      </button>
    </form>
  )
}

export default CommentForm
