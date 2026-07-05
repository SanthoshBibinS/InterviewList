import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Upcoming from "./pages/Upcoming";
import History from "./pages/History";
import Update from "./pages/Update";
import Profile from "./pages/Profile";

function App() {
  return (
    <div className="">
      <BrowserRouter>
        <Routes>
          {/* Authentication */}

          <Route path="/" element={<SignIn />} />

          <Route path="/signup" element={<SignUp />} />

          {/* Protected Pages */}

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Layout>
                  <Home />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/upcoming"
            element={
              <ProtectedRoute>
                <Layout>
                  <Upcoming />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <Layout>
                  <History />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/update"
            element={
              <ProtectedRoute>
                <Layout>
                  <Update />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/update/:id"
            element={
              <ProtectedRoute>
                <Layout>
                  <Update />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
