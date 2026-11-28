import { useState } from 'react'
import styles from './LikeButton.module.css'

function LikeButton({ initialLikes = 0 }) {
  const [liked, setLiked] = useState(false)
  const count = initialLikes + (liked ? 1 : 0)

  return (
    <button
      type="button"
      className={`${styles.like} ${liked ? styles.liked : ''}`}
      onClick={() => setLiked((prev) => !prev)}
      aria-pressed={liked}
      aria-label={liked ? 'Unlike this post' : 'Like this post'}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M12 21s-7.5-4.6-9.6-9.2C.9 8.5 2.8 5 6.2 5c2 0 3.2 1.1 3.8 2.1h.0C10.6 6.1 11.8 5 13.8 5c3.4 0 5.3 3.5 3.8 6.8C19.5 16.4 12 21 12 21Z"
          transform="translate(0.4 0)"
        />
      </svg>
      <span>{count}</span>
    </button>
  )
}

export default LikeButton
