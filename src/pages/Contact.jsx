function Contact() {
  return (
    <>
      <section className="bg-[url('https://ridiculousman.com/wp-content/uploads/2015/06/nature-wallpapers-nature-travel-water-landscape-evening-seashell-ocean-wallpaper-desktop-tropical-e1434005372299.jpg')] bg-white bg-center bg-cover bg-repeat w-full h-[60vh] relative flex items-center justify-center">
        <h1 className="z-50 text-[#ffff] text-7xl font-bold text-shadow-2xl text-shadow-black">Contact Us</h1>
      </section>

      <section className="container mx-auto py-16">
        <h2 className="tracking-widest text-5xl text-[#4D93D4]  font-bold font-raleway mb-6">Get in Touch</h2>
        <p className="text-xl text-gray-700 mb-6">We’d love to hear from you! Whether you have questions, feedback, or want to collaborate, reach out using the form below.</p>
        <form className="space-y-6 w-[60%]">
          <input type="text" placeholder="Name" className="w-full border rounded-lg p-4"/>
          <input type="email" placeholder="Email" className="w-full border rounded-lg p-4"/>
          <input type="text" placeholder="Subject" className="w-full border rounded-lg p-4"/>
          <textarea placeholder="Your Message" rows="6" className="w-full border rounded-lg p-4"></textarea>
          <button className="bg-[#4D93D4] text-white px-8 py-4 rounded-2xl hover:bg-[#3a77aa] duration-500">Send Message</button>
        </form>
      </section>

      <section className="container mx-auto py-16 bg-gray-50 rounded-2xl p-16 my-10">
        <h2 className="tracking-widest text-5xl text-[#4D93D4] font-bold font-raleway mb-6">Our Location</h2>
        <p className="text-xl text-gray-700 mb-6">Visit us at our office or reach out via phone or email. We welcome in-person meetings by appointment.</p>
        <div className="grid grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-semibold text-[#4D93D4] mb-3">Address</h3>
            <p className="text-gray-700">123 Main Street, Nantucket, MA 02554</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-[#4D93D4] mb-3">Contact Info</h3>
            <p className="text-gray-700 mb-2">Phone: (123) 456-7890</p>
            <p className="text-gray-700">Email: info@remain.org</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
