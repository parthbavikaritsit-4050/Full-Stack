import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import Home from "./components/Home"
import UserProfile from "./components/userprofile"
import postList from "./components/postlist"
import withBorder from "./components/withborder"
import PostList from "./components/postlist"

function App() {
  const UserProfileWithBorder = withBorder(UserProfile);
  const HomeWithBorder = withBorder(Home);
  return (
    <BrowserRouter>
    
      <Link to="/"> Home </Link>
      <Link to="/users"> User Profiles </Link>
      <Link to="/posts"> User Posts </Link>

      <Routes>
        <Route path="" element={ <HomeWithBorder />} />
        <Route path="users" element={ <UserProfileWithBorder />} />
        <Route path="posts" element={ <PostList />} />
      </Routes>
    </BrowserRouter>
  )
}
export default App