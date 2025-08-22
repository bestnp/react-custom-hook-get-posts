import { useParams,useNavigate } from "react-router-dom";
import useBlogPosts from "../hooks/useBlogPosts";

function ViewPostPage() {
  const navigate = useNavigate();
  const {id} = useParams ();
  const {posts, isLoading, isError}= useBlogPosts ();

const current = posts.find ((p) => String (p.id)=== String (id));
  
  // const getPosts = async () => {
  //   try {
  //     setIsError(false);
  //     setIsLoading(true);
  //     const results = await axios("http://localhost:4000/posts");
  //     setPosts(results.data.data);
  //     setIsLoading(false);
  //   } catch (error) {
  //     setIsError(true);
  //   }
  // };


  return (
    <div>
      <h1>View Post Page</h1>
      <div className="view-post-container">
        <h2> {current?.title ?? "Not Found"}</h2>
        <p>{current?.content}</p>
      </div>

      <hr />
      <div className="show-all-posts-container">
        <h2>All Posts</h2>

        {posts.map((post) => {
          return (
            <div key={post.id} className="post">
              <h1>{post.title}</h1>

              <div className="post-actions" >

                <button className="view-button" 
                onClick={() => navigate (`/post/view/${post.id}`)}>
                  View post
                  </button>
              </div>
            </div>
          );
        })}
        {isError ? <h1>Request failed</h1> : null}
        {isLoading ? <h1>Loading ....</h1> : null}
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;
