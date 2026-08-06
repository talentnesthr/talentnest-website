import { Link } from "react-router-dom";

import zepto from "../assets/clients/zepto.png";
import blinkit from "../assets/clients/blinkit.png";
import amul from "../assets/clients/amul.png";
import adani from "../assets/clients/adani.png";
import dholera from "../assets/clients/dholera.png";
import aptronix from "../assets/clients/aptronix.png";


function Home(){

return(

<>


{/* HERO SECTION */}

<section className="hero">


<div className="hero-left">

<h5>
WELCOME TO TALENTNEST HR SOLUTIONS
</h5>


<h1>
Connecting Businesses With Exceptional Talent
</h1>


<p>
TalentNest HR Solutions is a trusted recruitment and staffing partner
delivering skilled manpower, permanent staffing, payroll services and
workforce solutions across multiple industries.
</p>


<div className="hero-buttons">

<Link to="/contact">
<button>
Request Manpower
</button>
</Link>


<Link to="/services">

<button className="outline-btn">
Our Services
</button>

</Link>


</div>


</div>



<div className="hero-right">

<img

src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900"

alt="TalentNest HR Solutions"

/>

</div>


</section>





{/* STATS */}

<section className="stats">


<div className="stat-card">

<h2>
2800+
</h2>

<p>
Active Workforce
</p>

</div>



<div className="stat-card">

<h2>
40+
</h2>

<p>
Trusted Clients
</p>

</div>



<div className="stat-card">

<h2>
10+
</h2>

<p>
Industries Served
</p>

</div>



<div className="stat-card">

<h2>
24×7
</h2>

<p>
Recruitment Support
</p>

</div>


</section>






{/* ABOUT */}


<section className="about-home">


<div className="about-image">

<img

src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900"

alt="TalentNest Team"

/>

</div>



<div className="about-content">


<h5>
WHO WE ARE
</h5>


<h2>
Your Trusted Recruitment Partner
</h2>



<p>

TalentNest HR Solutions is a professional recruitment and staffing
company helping businesses hire skilled professionals quickly and
efficiently.

</p>


<p>

We specialize in permanent staffing, IT staffing, payroll management,
gig workers and customized workforce solutions across multiple industries.

</p>


<p>

Our experienced recruitment team understands manpower requirements
and delivers quality candidates within committed timelines.

</p>


</div>


</section>






{/* FOUNDER */}


<section className="founder-section">


<div className="founder-image">


<img

src="/founder.jpg"

alt="Aayush Makwana Founder & CEO"

/>


</div>



<div className="founder-content">


<h5>
MESSAGE FROM OUR FOUNDER
</h5>


<h2>
Aayush Makwana
</h2>


<h3>
Founder & CEO
</h3>


<p>

At TalentNest HR Solutions, our vision is to connect businesses
with the right talent and create meaningful career opportunities
for candidates.

</p>



<p>

We believe strong organizations are built by strong people.
Our mission is to provide reliable workforce solutions with
quality, transparency and commitment.

</p>



<p>

We help companies build productive teams while helping candidates
find better career opportunities.

</p>



</div>


</section>
{/* WHAT WE DO */}

<section className="what-we-do">


<div className="section-title">

<h5>
WHAT WE DO
</h5>


<h2>
Recruitment Solutions That Fit Your Business
</h2>


<p>
We understand your hiring requirements and provide skilled workforce
solutions with speed and quality.
</p>


</div>



<div className="work-grid">


<div className="work-card">

<h3>
Requirement Analysis
</h3>

<p>
Understanding your manpower needs, job roles and business requirements.
</p>

</div>



<div className="work-card">

<h3>
Talent Sourcing
</h3>

<p>
Finding and selecting suitable candidates through professional recruitment.
</p>

</div>



<div className="work-card">

<h3>
Quick Deployment
</h3>

<p>
Fast candidate joining support to keep your business operations running.
</p>

</div>


</div>


</section>






{/* SERVICES */}


<section className="services-section">


<div className="section-title">

<h5>
OUR SERVICES
</h5>


<h2>
End-to-End Workforce Solutions
</h2>


<p>
Complete staffing solutions designed according to your business needs.
</p>


</div>




<div className="services-grid">


<div className="service-box">

<h3>
Permanent Staffing
</h3>

<p>
Recruiting skilled permanent employees matching your company requirements.
</p>

</div>




<div className="service-box">

<h3>
IT Staffing
</h3>

<p>
Providing IT professionals including developers, testers and technical experts.
</p>

</div>




<div className="service-box">

<h3>
Payroll Services
</h3>

<p>
Complete payroll support including salary, attendance, PF and ESIC management.
</p>

</div>




<div className="service-box">

<h3>
Gig Workers
</h3>

<p>
Providing warehouse staff, pickers, packers, delivery associates and helpers.
</p>

</div>



</div>


</section>






{/* INDUSTRIES */}


<section className="industries-section">


<div className="section-title">


<h5>
INDUSTRIES WE SERVE
</h5>


<h2>
Industries We Support
</h2>


<p>
Reliable workforce solutions across multiple industries.
</p>


</div>




<div className="industry-grid">


<div className="industry-box">
🚚 Quick Commerce
</div>


<div className="industry-box">
🛒 E-Commerce
</div>


<div className="industry-box">
📦 Logistics
</div>


<div className="industry-box">
🏭 Manufacturing
</div>


<div className="industry-box">
🏬 Warehouse
</div>


<div className="industry-box">
🏥 Healthcare
</div>


<div className="industry-box">
💊 Pharmaceutical
</div>


<div className="industry-box">
🏨 Hospitality
</div>


<div className="industry-box">
💼 Corporate
</div>


</div>


</section>






{/* CLIENTS */}


<section className="clients-section">


<div className="section-title">


<h5>
OUR CLIENTS
</h5>


<h2>
Trusted By Leading Companies
</h2>


<p>
We proudly support organizations with reliable workforce solutions.
</p>


</div>




<div className="client-grid">


<div className="client-logo">
<img src={zepto} alt="Zepto"/>
</div>



<div className="client-logo">
<img src={blinkit} alt="Blinkit"/>
</div>



<div className="client-logo">
<img src={amul} alt="Amul"/>
</div>



<div className="client-logo">
<img src={adani} alt="Adani"/>
</div>



<div className="client-logo">
<img src={dholera} alt="Dholera"/>
</div>



<div className="client-logo">
<img src={aptronix} alt="Aptronix"/>
</div>



</div>


</section>
{/* TESTIMONIALS */}

<section className="testimonial-section">


<div className="section-title">

<h5>
CLIENT TESTIMONIALS
</h5>


<h2>
What Our Clients Say
</h2>


<p>
Our clients trust us for quality manpower and professional HR support.
</p>


</div>




<div className="testimonial-grid">


<div className="testimonial-card">

<p>
"TalentNest HR Solutions helped us fulfil our manpower requirements
quickly with quality candidates and great support."
</p>


<h3>
HR Manager
</h3>


<span>
Logistics Industry
</span>


</div>





<div className="testimonial-card">

<p>
"Their recruitment team understands our requirements and provides
reliable workforce solutions on time."
</p>


<h3>
Operations Head
</h3>


<span>
E-Commerce Industry
</span>


</div>





<div className="testimonial-card">

<p>
"Professional service, quick response and excellent workforce
management support."
</p>


<h3>
Business Partner
</h3>


<span>
Manufacturing Industry
</span>


</div>



</div>


</section>








{/* FAQ */}


<section className="faq-section">


<div className="section-title">


<h5>
FAQ
</h5>


<h2>
Frequently Asked Questions
</h2>


<p>
Common questions about our staffing services.
</p>


</div>




<div className="faq-container">



<div className="faq-box">


<h3>
What services does TalentNest provide?
</h3>


<p>
We provide Permanent Staffing, IT Staffing, Payroll Services
and Gig Workforce solutions.
</p>


</div>





<div className="faq-box">


<h3>
How quickly can you provide manpower?
</h3>


<p>
We work on urgent requirements and provide suitable candidates
as per business needs.
</p>


</div>





<div className="faq-box">


<h3>
Which industries do you serve?
</h3>


<p>
We serve Logistics, E-Commerce, Quick Commerce, Manufacturing,
Warehouse and other industries.
</p>


</div>





<div className="faq-box">


<h3>
Do you provide payroll services?
</h3>


<p>
Yes, we provide payroll processing and compliance support.
</p>


</div>



</div>


</section>








{/* CONTACT CTA */}


<section className="enquiry">


<h1>
Need Manpower For Your Business?
</h1>


<p>
Get reliable workforce solutions from TalentNest HR Solutions.
</p>


<Link to="/contact">

<button>
Request Manpower
</button>

</Link>


</section>



</>

);

}


export default Home;