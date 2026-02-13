import { Button } from "@/components/ui/button";
import { Ghost } from "lucide-react";
import Link from "next/link";


export default function Navbar(){
    return(
       <nav className="flex justify-between items-center px-6 py-4 border-b bg-background">
        <h1 className=" text-xl font-bold">DevConnect</h1>

        <div className="flex gap-4">

            <Link href="/login">
            <Button variant="ghost">Login</Button>
            </Link>

            <Link href="/register">
            <Button>Register</Button>
            </Link>


        </div>
       </nav>
    )
}