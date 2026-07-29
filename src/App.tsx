import { RouterProvider } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider'
import { RoleProvider } from './context/RoleProvider'
import { router } from './routes/router'

function App() {
  return (
    <AuthProvider>
      <RoleProvider>
        <RouterProvider router={router} />
      </RoleProvider>
    </AuthProvider>
  )
}

export default App
