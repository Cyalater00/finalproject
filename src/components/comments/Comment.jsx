import { formatDate } from '../../utils/formatDate'
import styles from './Comment.module.css'

function Comment({ comment }) {
  const { author, text, date } = comment

  return (
    <li className={styles.comment}>
      <div className={styles.avatar} aria-hidden="true">
        {author.charAt(0).toUpperCase()}
      </div>
      <div>
        <p className={styles.meta}>
          <strong>{author}</strong>
          <time dateTime={date}>{formatDate(date)}</time>
        </p>
        <p className={styles.text}>{text}</p>
      </div>
    </li>
  )
}

export default Comment
