export default function section2() {
    return (
        <footer className="flex flex-col justify-center items-center">
            <div className="px-4 py-2">
                <div className="rounded-xl bg-muted bg-linear-to-br from-indigo-400 via-purple-400 to-pink-400 md:px-30 px-6 py-6 md:py-10 text-center justify-center items-center">
                    <div>
                        <p className=" text-lg md:text-3xl font-bold text-white">You are ready?</p>
                        <p className="mt-2 font-medium">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    </div>
            </div>
            
            </div>

        <div className="flex flex-col items-center text-center">
            <div className="flex items-center text-xl font-semibold pt-8 md:p-4 gap-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chart-no-axes-column-increasing preview-icon"><path d="M5 21v-6"/><path d="M12 21V9"/><path d="M19 21V3"/></svg>
                Saas Template
            </div>
            <ul className="mt-4 flex flex-col md:flex-row gap-x-3 text-lg font-semibold">
                <li>
                    <a href="#">Products</a>
                </li>
                <li>
                    <a href="#">Docs</a>
                </li>
                <li>
                    <a href="#">Blogs</a>
                </li>
                <li>
                    <a href="#">Community</a>
                </li>
                <li>
                    <a href="#">Company</a>
                </li>
            </ul>
        </div>
    <hr
    className=" border-linear-to-r from-blue-500 to-purple-500 h-2 md:p-3 w-80 md:w-200"/>
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4">
        <p className="text-sm text-gray-500">© 2026 SaaS Template. All rights reserved.</p>
    </div>
        </footer>
    );
}