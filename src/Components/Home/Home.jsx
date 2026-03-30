import Posts from '../Posts/Posts'
import axios from 'axios';
import IsLoading from '../isLoading/isLoading';
import { useQuery } from '@tanstack/react-query';
import CreatePost from '../createPost/createPost';

const Home = () => {

  // const [posts, setPosts] = useState(null)

  async function getAllPosts() {

    return await axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        token: localStorage.getItem("token")
      }
    })
  }

  const { isLoading, data } = useQuery({
    queryKey: ["posts"],
    queryFn: getAllPosts,
    // refetchInterval: 1000 * 60 * 5
  })
  
 console.log(data?.data.data.posts,"postss");
  
  // const postsData = data.data.data.posts
  if (isLoading) {
    return <IsLoading />
  }
  return (
    <>

      <div className='w-full md:w-[70%] lg:w-[60%] mx-auto p-5 my-10'>
        <CreatePost />

        {data.data.data.posts.map(function (post, idx) { return <Posts key={idx} post={post} isPostDetails={false} /> })}
      </div>
    </>
  )
}

export default Home
