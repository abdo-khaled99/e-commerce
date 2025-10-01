import Link from "next/link";

export default function NotFoundPage(){
    return <>
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
        <h1 className="font-bold text-2xl">404 Not Found</h1> 
        <p className="my-4">Your visited page not found. You may go home page.</p>
        <Link href={'/'} className="bg-black text-white rounded-lg p-2 hover:bg-gray-800">Back to home page</Link>
    </main>

    
    </>
}