function About() {
  return (
    <>
      <section className="bg-[url('https://images.unsplash.com/photo-1512649408904-c0a00fb810da?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGlnaHRob3VzZXxlbnwwfHwwfHx8MA%3D%3D')] bg-repeat bg-center bg-cover w-full h-[80vh] relative">
        <div className="bg-black opacity-30 w-[100%] h-[100%] absolute"></div>
        <h1 className="z-50 relative text-white text-7xl font-bold top-[40%] left-[10%]">About Us</h1>
      </section>

      <section className="container mx-auto py-16">
        <h2 className="tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway mb-6">Our Mission</h2>
        <p className="text-xl text-gray-700 leading-relaxed mb-6">
          Our mission is to empower communities through sustainable projects, innovation, and engagement.
          We focus on creating long-term impact by connecting people, knowledge, and resources to tackle environmental and cultural challenges.
        </p>
        <p className="text-xl text-gray-700 leading-relaxed">
          We believe that resilience starts at the community level, and we aim to provide tools and programs
          that help communities adapt, grow, and thrive in the face of change.
        </p>
      </section>

      <section className="container mx-auto bg-gray-100 p-16 rounded-2xl my-10">
        <h3 className="text-4xl text-[#4D93D4] font-bold mb-8">Our Core Values</h3>
        <div className="grid grid-cols-3 gap-8">
          <div>
            <h4 className="text-2xl font-semibold text-[#4D93D4] mb-3">Innovation</h4>
            <p className="text-gray-700">We explore creative solutions to strengthen communities and environments.</p>
          </div>
          <div>
            <h4 className="text-2xl font-semibold text-[#4D93D4] mb-3">Sustainability</h4>
            <p className="text-gray-700">Every initiative is designed for long-term environmental and social impact.</p>
          </div>
          <div>
            <h4 className="text-2xl font-semibold text-[#4D93D4] mb-3">Collaboration</h4>
            <p className="text-gray-700">We engage diverse voices and organizations to achieve shared goals.</p>
          </div>
        </div>
      </section>

      <section className="container mx-auto py-16">
        <h2 className="tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway mb-6">Our History</h2>
        <p className="text-xl text-gray-700 leading-relaxed mb-4">
          Founded decades ago, we have grown from a small local initiative into a platform that supports community resilience
          through philanthropy, research, and programs that inspire action. Our projects address both immediate needs and long-term solutions for environmental and social challenges.
        </p>
        <p className="text-xl text-gray-700 leading-relaxed">
          Over the years, we have partnered with local organizations, educational institutions, and government bodies
          to create initiatives that empower communities, conserve natural resources, and strengthen cultural identity.
        </p>
      </section>

      <section className="container mx-auto py-16 bg-gray-50 rounded-2xl p-16 my-10">
        <h2 className="tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway mb-6">Our Approach</h2>
        <p className="text-xl text-gray-700 leading-relaxed mb-4">
          Our approach combines research, community engagement, and strategic investment to ensure meaningful impact.
          We focus on sustainable development, educational outreach, and innovative solutions to foster resilience and growth.
        </p>
        <p className="text-xl text-gray-700 leading-relaxed">
          By integrating technology, local knowledge, and creative thinking, we design programs that empower communities
          while respecting their traditions and unique environment.
        </p>
      </section>
    </>
  );
}

export default About;
