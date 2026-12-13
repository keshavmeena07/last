import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'

// Protects /admin: must be signed in AND listed in public.profiles (admin).
export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request })
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(list: { name: string; value: string; options: CookieOptions }[]) {
        list.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      },
    },
  })
  const { data: { user } } = await supabase.auth.getUser()
  const path = request.nextUrl.pathname
  if (path !== '/admin/login') {
    const toLogin = (q = '') => NextResponse.redirect(new URL('/admin/login' + q, request.url))
    if (!user) return toLogin()
    const { data } = await supabase.from('profiles').select('id').eq('id', user.id).maybeSingle()
    if (!data) return toLogin('?error=unauthorized')
  }
  return response
}
export const config = { matcher: ['/admin/:path*'] }
