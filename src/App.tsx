import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from './components/ui/tooltip';
import { UserProvider } from '@/context/UserContext';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from "@/components/ui/sonner"
import Login from './pages/Login';
import Register from './pages/Register';

const queryClient = new QueryClient();

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <UserProvider>
            <Router>
              <Toaster />
              <Routes>
                {/* Page d'accueil : redirige vers lobby (ou login selon besoin) */}
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                {/* <Route path="/lobby" element={<PrivateRoute><Lobby /></PrivateRoute>} />
                <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
                <Route path="/profile-visitor/:userId" element={<PrivateRoute><ProfileVisitor /></PrivateRoute>} />
                <Route path="/notifications" element={<PrivateRoute><Notifications /></PrivateRoute>} />
                <Route path="/game-progress" element={<PrivateRoute><GameProgress /></PrivateRoute>} />
                <Route path="/rules" element={<PrivateRoute><GameRules /></PrivateRoute>} />
                <Route path="/join/:id" element={<PrivateRoute><JoinTable /></PrivateRoute>} /> */}
              </Routes>
            </Router>
          </UserProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </>
  )
}

export default App
