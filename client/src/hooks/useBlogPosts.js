import { useState, useEffect } from "react";
import axios from "axios";

export default function useBlogPosts () {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] 
    = useState(true);
    const [isError, setIsError] 
    = useState(false);

useEffect (() => {
    const getPosts = async () => {
        try {
          setIsError(false);
          setIsLoading(true);
          const results = await axios("http://localhost:4000/posts");
          setPosts(results.data.data);
          setIsLoading(false);
        } catch (error) {
          setIsError(true);
        }
      };
      getPosts();
}, []);
return {posts, isLoading, isError};
}

