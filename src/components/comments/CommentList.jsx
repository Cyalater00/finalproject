import Comment from './Comment'
import styles from './CommentList.module.css'

function CommentList({ comments }) {
  if (comments.length === 0) {
    return <p className={styles.empty}>No comments yet. Be the first to write one.</p>
  }

  return (
    <ul className={styles.list}>
      {comments.map((comment) => (
        <Comment key={comment.id} comment={comment} />
      ))}
    </ul>
  )
}

export default CommentList
