import { useMutation, useQuery } from '@tanstack/react-query'
import { login, me, register, verifyEmail } from '../api/auth.api'
import type { RegisterDto, VerifyDto, LoginDto } from '../api/auth.api'


export function useRegister() {
return useMutation({ mutationFn: (d: RegisterDto) => register(d) })
}
export function useVerify() {
return useMutation({ mutationFn: (d: VerifyDto) => verifyEmail(d) })
}
export function useLogin() {
return useMutation({ mutationFn: (d: LoginDto) => login(d) })
}
export function useMe(enabled = true) {
return useQuery({ queryKey: ['me'], queryFn: me, enabled })
}