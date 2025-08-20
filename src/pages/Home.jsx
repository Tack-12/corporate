
function Home() {
    return (
        <>
            <section className="bg-[url('https://remain.org/app/uploads/2023/07/our-work-1800x811.jpg')] bg-repeat bg-bottom bg-cover w-full h-[80vh] relative">
                <div className="bg-black opacity-20 w-[100%] h-[100%] absolute" ></div>
                <img className="w-100  z-50 relative top-[300px] left-[750px]" src="https://remain.org/app/uploads/2023/08/RN_Logo_FinalRGB_Wite-1.svg" alt="" />
            </section>

            <section className="container mx-auto ">
                <h1 className="tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway py-5"> It Takes An Island</h1>
                <p className="tracking-widest text-3xl text-black font-raleway font-stretch-semi-expanded my-3"> As an elbow of sand 30 miles out to sea, Nantucket has always withstood strong storms and cultural shifts. For generations, its people have proven to be naturally resilient. Remain strives to strengthen that spirit of enduring economic, social and environmental vitality.</p>
            </section>

            <section className="container mx-auto bg-gray-200 p-[50px] pb-[200px] relative">
                <div className="flex justify-between ">
                    <h2 className=" w-[40%] tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway py-5 ">Our Mission</h2>
                    <div className="w-[60%]">
                        <p className="tracking-widest text-xl text-[#4D93D4] font-stretch-semi-expanded my-3">The Remain mission is to bring creative thinking to environmental and community challenges, elevate local industry and encourage innovation and resilience across the island through its dual entities, Remain Nantucket and Remain Ventures.</p>
                        <button className="text-[#4D93D4] border-[#4D93D4] border-1 rounded-2xl px-3 py-1 hover:text-white hover:bg-[#4D93D4] duration-700 "> Explore Remaining</button>
                    </div>
                </div>

                <div className="flex justify-around py-6">
                    <div className="w-[35%]">
                        <h3 className="text-[#4D93D4] text-2xl py-3">REIMAGINE</h3>
                        <p className="text-[#4D93D4] text-md  font-stretch-semi-expanded">As Nantucket confronts local, regional and global issues, Remain provides grants and programming to strengthen the island’s sustainability for decades to come.</p>
                    </div>

                    <div className="w-[35%]">
                        <h3 className="text-[#4D93D4] text-2xl py-3">REVITALIZE</h3>
                        <p className="text-[#4D93D4] text-md  font-stretch-semi-expanded">Combining lessons from history and innovations for tomorrow, Remain engages our community in continuous dialogue to identify challenges and develop solutions.</p>
                    </div>

                    <div className="w-[30%] ">
                        <h3 className="text-[#4D93D4] text-2xl py-3">REMAIN</h3>
                        <p className="text-[#4D93D4]  font-stretch-semi-expanded">By blending philanthropy and investment, Remain elevates our resilient community.</p>
                    </div>

                    <img className=" absolute z-20 w-[440px] h-[590px] left-[50px] bottom-[-400px] rounded-2xl" src="https://remain.org/app/uploads/2024/10/Environment-Projects-RN-2024-Nantucket-Footprints-Butterflies-on-native-field-flowers-e1729780591759.jpg" alt="" />
                    <img className=" absolute z-20 w-[440px] h-[590px] left-[540px] bottom-[-400px] rounded-2xl" src="https://remain.org/app/uploads/2024/03/5-Amelia-Entry-Hoenk-50percent-JN6A3718-copy-1-1800x2366.jpg" alt="" />
                    <img className=" absolute z-20 w-[440px] h-[590px] left-[1050px] bottom-[-400px] rounded-2xl" src="https://remain.org/app/uploads/2024/12/Home-Page-Remain-Staff-Office-58-Main-Street-IMG-2236-1800x2271.jpg" alt="" />

                </div>

            </section>

            <section className="container mx-auto mt-[450px]">

                <h3 className="flex items-center text-2xl font-semibold text-black">
                    OVERVIEW
                    <span className="ml-3 flex-1 h-px bg-black"></span>
                </h3>

                <div className="flex gap-5">
                    <div className="w-[40%]">
                        <h1 className="tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway "> Nantucket is a place where...</h1>
                        <p className="tracking-widest text-3xl text-black font-raleway font-stretch-semi-expanded my-3"> ideas are tried, tested and transformed into tools that can be shared with other communities.</p>
                    </div>

                    <div className="w-[60%] py-3">
                        <p className="pt-20">Remain highlights, pilots and funds strategic initiatives inspired by a range of voices that articulate visions for a more resilient Nantucket. We offer opportunities for programs and collaboration between nonprofit organizations, municipal initiatives and small business ventures.</p>
                        <p className="flex items-center font-semibold text-[#4D93D4] py-3">
                            <span className="mr-3 w-[100px] h-px bg-[#4D93D4]"></span>
                            OurWork
                        </p>
                    </div>

                </div>

            </section>

        </>
    )
}

export default Home