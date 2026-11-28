import BlogPost from './BlogPost'
import styles from './PostList.module.css'

function PostList({ posts }) {
  return (
    <div className={styles.list} id="plants">
      {posts.map((post) => (
        <BlogPost key={post.id} post={post} />
      ))}
    </div>
  )
}

export default PostList
