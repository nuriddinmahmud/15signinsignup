import api from '../lib/axios'


export type RegisterDto = { fullname: string; email: string; password: string; phone?: string }
export type VerifyDto = { email: string; code: string }
export type LoginDto = { email: string; password: string }


export async function register(req: RegisterDto) {
const { data } = await api.post('/api/auth/register', req)
return data
}


export async function verifyEmail(req: VerifyDto) {
const { data } = await api.post('/api/auth/verify-email', req)
return data
}


export async function login(req: LoginDto) {
const { data } = await api.post('/api/auth/login', req)
return data as { token: string }
}


export async function me() {
const { data } = await api.get('/api/auth/me')
return data
}