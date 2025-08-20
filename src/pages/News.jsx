function News() {
  return (
    <>
      <section className="bg-[url('https://images.pexels.com/photos/1102402/pexels-photo-1102402.jpeg?cs=srgb&dl=pexels-eberhardgross-1102402.jpg&fm=jpg')] bg-repeat bg-center bg-cover w-full h-[80vh] relative">
        <div className="bg-black opacity-30 w-[100%] h-[100%] absolute"></div>
        <h1 className="z-50 relative text-white text-7xl font-bold top-[40%] left-[10%]">News & Updates</h1>
      </section>

      <section className="container mx-auto py-16">
        <h2 className="tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway mb-6">Latest News</h2>
        <p className="text-xl text-gray-700 leading-relaxed mb-6">
          Stay informed about our latest projects, events, and initiatives. Our news section highlights how we are making
          a positive impact in communities and the environment.
        </p>
        <div className="space-y-10">
          <article className="bg-gray-100 p-8 rounded-2xl shadow-md">
            <h3 className="text-3xl font-semibold text-[#4D93D4] mb-3">Community Workshop Launch</h3>
            <p className="text-gray-700 mb-2">We recently hosted a workshop to empower local youth with sustainable practices and creative thinking skills.</p>
            <p className="text-gray-500 text-sm">Published: August 2025</p>
          </article>

          <article className="bg-gray-100 p-8 rounded-2xl shadow-md">
            <h3 className="text-3xl font-semibold text-[#4D93D4] mb-3">Environmental Conservation Grant</h3>
            <p className="text-gray-700 mb-2">Our team awarded grants to local organizations working on preserving native habitats and biodiversity.</p>
            <p className="text-gray-500 text-sm">Published: July 2025</p>
          </article>

          <article className="bg-gray-100 p-8 rounded-2xl shadow-md">
            <h3 className="text-3xl font-semibold text-[#4D93D4] mb-3">Annual Impact Report</h3>
            <p className="text-gray-700 mb-2">Discover how our programs have influenced communities and the environment over the past year.</p>
            <p className="text-gray-500 text-sm">Published: June 2025</p>
          </article>
        </div>
      </section>

      <section className="container mx-auto py-16 bg-gray-50 rounded-2xl p-16 my-10">
        <h2 className="tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway mb-6">Subscribe to Updates</h2>
        <p className="text-xl text-gray-700 mb-6">Join our newsletter to receive the latest news, project highlights, and event invitations directly in your inbox.</p>
        <form className="flex gap-4">
          <input type="email" placeholder="Your Email" className="w-[50%] border rounded-lg p-3"/>
          <button className="bg-[#4D93D4] text-white px-6 py-3 rounded-2xl hover:bg-[#3a77aa] duration-500">Subscribe</button>
        </form>
      </section>
    </>
  );
}

export default News;
