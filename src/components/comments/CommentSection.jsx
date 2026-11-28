import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import CommentForm from './CommentForm'
import CommentList from './CommentList'
import styles from './CommentSection.module.css'

function CommentSection({ initialComments = [] }) {
  const { isAuthenticated, user } = useAuth()
  const [comments, setComments] = useState(initialComments)

  const addComment = (text) => {
    const newComment = {
      id: Date.now(),
      author: user.username,
      text,
      date: new Date().toISOString().slice(0, 10),
    }
    setComments((prev) => [newComment, ...prev])
  }

  return (
    <section className={styles.section}>
      <h3 className={styles.heading}>Comments ({comments.length})</h3>
      {isAuthenticated ? (
        <CommentForm onSubmit={addComment} />
      ) : (
        <p className={styles.loginPrompt}>
          <Link to="/login">Log in</Link> to leave a comment.
        </p>
      )}
      <CommentList comments={comments} />
    </section>
  )
}

export default CommentSection
