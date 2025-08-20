
import { navItems } from "./Data";



function Footer() {
  return (
    <>
      <footer className="bg-[#91918C] ">
        <section >
          <div className="container mx-auto py-20">
            <div className="flex justify-between">
              <h1 className=" tracking-widest text-3xl text-[#ffff] font-semibold font-raleway">REMAIN</h1>
              <ul className="flex justify gap-9">
                {navItems.map(a =>
                  <li className="text-xl text-[#ffff] font-raleway" key={a}>{a}</li>
                )}
              </ul>
            </div>
            <div className="bg-bottom bg-white h-[1px] w-full my-2"></div>
          </div>
        </section>

        <section >
          <div className="container mx-auto py-3">
            <div className="flex justify-end gap-3">
                <i class="bi bi-linkedin text-3xl text-white"></i>
                <i class="bi bi-instagram text-3xl text-white"></i>
            </div>
            <div className="bg-bottom bg-white h-[1px] w-full my-2"></div>
          </div>
        </section>

        <section >
          <div className="container mx-auto py-3">
            <div className="flex justify-between gap-3">
                <p className="text-white font-raleway">COPYRIGHT 2025 REMAIN, All Rights Reserved</p>
                <p className="text-white font-raleway whitespace-pre-wrap">Terms of Use          Privacy Notice</p>
            </div>
            <div className="bg-bottom bg-white h-[1px] w-full my-2"></div>
          </div>
        </section>

        
         

      </footer>

      
    </>
  )
}

export default Footer