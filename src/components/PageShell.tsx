import { Layout, Menu, type MenuProps } from 'antd'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store'
import { logout } from '../features/auth/authSlice'

const { Header, Content } = Layout

const menuItems: MenuProps['items'] = [
  { key: 'register', label: <Link to="/register">Register</Link> },
  { key: 'verify',   label: <Link to="/verify">Verify</Link> },
  { key: 'login',    label: <Link to="/login">Login</Link> },
  { key: 'profile',  label: <Link to="/profile">Profile</Link> },
]

export default function PageShell({ children }: { children: React.ReactNode }) {
  const token = useAppSelector(s => s.auth.token)
  const dispatch = useAppDispatch()

  return (
    <Layout className="min-h-screen">
      <Header className="!bg-white shadow">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold">Xon's Garden</Link>
          <Menu mode="horizontal" selectable={false} items={menuItems} className="flex-1 ml-6" />
          {token && (
            <button
              onClick={() => dispatch(logout())}
              className="px-3 py-1 rounded-md bg-red-500 text-white"
            >
              Logout
            </button>
          )}
        </div>
      </Header>
      <Content className="container mx-auto p-6">{children}</Content>
    </Layout>
  )
}
