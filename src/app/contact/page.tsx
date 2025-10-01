import { Mail, Phone } from "lucide-react";

export default function contact(){

    return  <>
    <main className="my-5 flex justify-evenly items-center ">
        <div className="w-1/4 border border-gray-100 rounded-xl shadow p-4">
        <div>
            <Phone className="inline me-2.5" />
            <h3 className="font-semibold text-lg inline">Call To Us </h3>
        </div>
            <p>We are available 24/7, 7 days a week.</p>
            <p>Phone: +8801611112222</p>
            <hr className="my-3"/>
            <div>
                <Mail className="inline me-2.5" />
                <h3 className="font-semibold text-lg inline">Write To US</h3>
            </div>
            <p>Fill out our form and we will contact you within 24 hours.</p>
            <p>Emails: customer@exclusive.com</p>
            <p>Emails: support@exclusive.com</p>

        </div>
        <div className="w-1/2 border border-gray-100 rounded-xl shadow p-4 ">
        <form action="" className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Your Name" className="border border-gray-300 rounded-lg p-2 w-full" required/>
            <input type="email" placeholder="your Email" className="border border-gray-300 rounded-lg p-2 w-full" required/>
            <input type="tel" placeholder="Your Phone" className="border border-gray-300 rounded-lg p-2 w-full" required/> 
            <textarea placeholder="Your Message" className="border border-gray-300 rounded-lg p-2 w-full col-span-2" rows={5} required></textarea>
            <button type="submit" className="bg-black text-white rounded-lg p-2 col-span-2 hover:bg-gray-800">Send Message</button> 
        </form>
        </div>
    </main>
    </>
}