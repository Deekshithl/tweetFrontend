import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/profile";
import Tweets from "./pages/tweets";
import CreateTweet from "./pages/CreateTweets";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Tweets />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/tweets" element={<Tweets />} />
          <Route path="/createtweets" element={<CreateTweet />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;