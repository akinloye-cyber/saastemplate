export default function money() {
  return (
    <main>
      <section className="items-center m-6 justify-center py-4 md:py-30  px-6 pl-2 md:px-36">
        <div className="mt-3 text-center text-2xl md:text-5xl font-bold tracking-tight p-4">
        <h1>The Perfect 
        <span className="text-purple-600"> SaaS template </span>
        to build and scale<br /> your business with ease.
        </h1>
      </div>
        <p className="text-gray-500 text-lg md:text-2xl text-center">A free and open-source landing page template for your SaaS business, built with React,<br /> TypeScript, Shadcn UI, and Tailwind CSS.</p>


        <div className="flex flex-col md:flex-row gap-10 mt-1 justify-center items-center">
          <button className=" cursor-pointer font-bold rounded-lg text-center bg-white text-purple-900 w-80 h-12 md:w-50 justify-center items-center flex gap-3 p-0 m-0 border-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>
            Star on GitHub</button>
          <button className=" cursor-pointer font-bold rounded-lg text-center text-white bg-black w-80 h-12 md:w-80 justify-center flex gap-3 items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>
            Get Next.js Saas Starter Kit</button>
        </div>
      </section>
    </main>
  );
}
