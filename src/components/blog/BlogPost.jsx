import LikeButton from './LikeButton'
import CommentSection from '../comments/CommentSection'
import { formatDate } from '../../utils/formatDate'
import styles from './BlogPost.module.css'

function BlogPost({ post }) {
  const { title, author, date, content, likes, comments } = post

  return (
    <article className={styles.post}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.meta}>
        By {author} on <time dateTime={date}>{formatDate(date)}</time>
      </p>
      <div className={styles.content}>
        {content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <LikeButton initialLikes={likes} />
      <CommentSection initialComments={comments} />
    </article>
  )
}

export default BlogPost
