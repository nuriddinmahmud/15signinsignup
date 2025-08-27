import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'
import './index.css'
import 'antd/dist/reset.css'


const qc = new QueryClient()


ReactDOM.createRoot(document.getElementById('root')!).render(
<React.StrictMode>
<Provider store={store}>
<QueryClientProvider client={qc}>
<BrowserRouter>
<App />
</BrowserRouter>
</QueryClientProvider>
</Provider>
</React.StrictMode>
)