function Team() {
  return (
    <>
      <section className="bg-[url('https://remain.org/app/uploads/2024/12/Home-Page-Remain-Staff-Office-58-Main-Street-IMG-2236-1800x2271.jpg')] bg-repeat bg-center bg-cover w-full h-[80vh] relative">
        <div className="bg-black opacity-30 w-[100%] h-[100%] absolute"></div>
        <h1 className="z-50 relative text-white text-7xl font-bold top-[40%] left-[10%]">Our Team</h1>
      </section>

      <section className="container mx-auto py-16">
        <h2 className="tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway mb-6">Meet the People Behind Our Mission</h2>
        <p className="text-xl text-gray-700 leading-relaxed mb-6">
          Our team is composed of passionate individuals from diverse backgrounds who share a common goal: to empower communities
          and strengthen resilience through sustainable projects and innovation.
        </p>
        <p className="text-xl text-gray-700 leading-relaxed">
          Together, we collaborate across disciplines, combining expertise in community development, environmental science,
          education, and technology to create impactful initiatives.
        </p>
      </section>

      <section className="container mx-auto bg-gray-100 p-16 rounded-2xl my-10">
        <h3 className="text-4xl text-[#4D93D4] font-bold mb-8">Core Team Members</h3>
        <div className="grid grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <div className="w-32 h-32 mx-auto bg-gray-300 rounded-full mb-4"></div>
            <h4 className="text-2xl font-semibold text-[#4D93D4]">Jane Doe</h4>
            <p className="text-gray-500">Executive Director</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <div className="w-32 h-32 mx-auto bg-gray-300 rounded-full mb-4"></div>
            <h4 className="text-2xl font-semibold text-[#4D93D4]">John Smith</h4>
            <p className="text-gray-500">Program Manager</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <div className="w-32 h-32 mx-auto bg-gray-300 rounded-full mb-4"></div>
            <h4 className="text-2xl font-semibold text-[#4D93D4]">Emily Clark</h4>
            <p className="text-gray-500">Community Coordinator</p>
          </div>
        </div>
      </section>

      <section className="container mx-auto py-16">
        <h2 className="tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway mb-6">Our Team Philosophy</h2>
        <p className="text-xl text-gray-700 leading-relaxed mb-4">
          Collaboration, transparency, and innovation guide our work. Each member brings unique strengths and
          perspectives, allowing us to address complex challenges and develop solutions that have lasting impact.
        </p>
        <p className="text-xl text-gray-700 leading-relaxed">
          By fostering a culture of trust, mentorship, and creativity, we ensure that our team not only works efficiently
          but also inspires those we serve.
        </p>
      </section>
    </>
  );
}

export default Team;
