import "../styles/services.css";
import { services } from "../data/servicesData";
import ServiceCard from "../components/ServiceCard";
import { FaSearch } from "react-icons/fa";
import Footer from "../components/Footer";

const Services = () => {

return (

<div className="services-page">

<section className="service-hero">

<h1>Find Your Perfect Service</h1>

<p>
Choose from trusted professionals near you.
</p>

<div className="search-box">

<FaSearch/>

<input
type="text"
placeholder="Search services..."
/>

</div>

</section>

<section className="popular">

<h2>Popular Categories</h2>

<div className="chips">

{services.slice(0,8).map(service=>

<button key={service.id}>
{service.title}
</button>

)}

</div>

</section>

<section className="services-grid">

<h2>All Services</h2>

<div className="grid">

{services.map(service=>

<ServiceCard
key={service.id}
service={service}
/>

)}

</div>

</section>

<section className="custom-service">

<h2>Can't find your service?</h2>

<p>
Request a custom service and we'll connect you with the right professional.
</p>

<button>Request Service</button>

</section>


</div>

);

};

export default Services;