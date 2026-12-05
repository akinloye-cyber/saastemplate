export default function Example(){
    return (
        <nav className="flex items-center p-4 md:px-36 justify-between">
            {/* <div className=" flex items-center relative"> */}
        <div className=" flex font-semibold p-4 gap-6 justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chart-no-axes-column-increasing preview-icon"><path d="M5 21v-6"/><path d="M12 21V9"/><path d="M19 21V3"/></svg>
        <h1 className="text-2xl">SaaS Template</h1>
        </div>

         <input type="checkbox" id="menu-toggle" class="peer hidden" />
    <label for="menu-toggle" class="md:hidden cursor-pointer">
      <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </label>
        <ul class="font-semibold justify-between hidden peer-checked:flex flex-col md:flex md:flex-row md:static absolute top-14 left-0 w-full md:w-auto bg-gray-200 md:bg-transparent p-4 md:p-0 gap-4 shadow-lg md:shadow-none z-10">
            <li><a href="#">Product</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Docs</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">About</a></li>
        </ul>
        {/* </div> */}
        </nav>
    
    )
}
