function Contact() {

  return (

    <section className="section">

      <h1>
        Contact TalentNest HR Solutions
      </h1>


      <p>
        Share your manpower requirements with us.
        Our team will connect with you.
      </p>


      <div className="contact-box">


        <input 
          type="text" 
          placeholder="Your Name"
        />


        <input 
          type="text" 
          placeholder="Company Name"
        />


        <input 
          type="number" 
          placeholder="Mobile Number"
        />


        <input 
          type="email" 
          placeholder="Email Address"
        />


        <textarea
          placeholder="Your Requirement"
        ></textarea>


        <button>
          Submit Enquiry
        </button>


      </div>


      <div className="company-details">

        <h2>
          TalentNest HR Solutions
        </h2>

        <p>
          📍 Ahmedabad, Gujarat
        </p>

        <p>
          📞 +91 84880 70777
        </p>

        <p>
          ✉️ talentnesthrsolution@gmail.com
        </p>

      </div>


    </section>

  );

}

export default Contact;