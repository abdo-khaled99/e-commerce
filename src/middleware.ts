import { NextResponse, NextRequest } from 'next/server'
 
// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {

    const token = request.cookies.get('next-auth.session-token')
    if(token){
        return NextResponse.next()
    }else{
  return NextResponse.redirect(new URL('/home', request.url))}
}
 
export const config = {
  matcher: ['/cart','/'],
}