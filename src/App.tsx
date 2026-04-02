import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Profile } from './pages/Profile';
import { CreatePost } from './pages/CreatePost';
import { PostPage } from "./pages/PostPage";

import { ResetPassword } from './pages/ResetPassword';
import { UserPublicProfile } from './pages/UserPublicProfile';


export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="explore" element={<Explore />} />
              <Route path="profile" element={<Profile />} />
              <Route path="create" element={<CreatePost />} />
              <Route path="/post/:id" element={<PostPage />} />
              <Route path="/profile/:username" element={<UserPublicProfile />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} />

            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
