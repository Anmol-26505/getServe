import "../styles/services.css";
import { FaArrowRight } from "react-icons/fa6";
import Footer from "./Footer";

const ServiceCard = ({service}) => {

return (

<div className="service-card">

<div
className="service-icon"
style={{background:service.color}}
>
{service.icon}
</div>

<h3>{service.title}</h3>

<p>{service.providers}+ Professionals</p>

<div className="card-bottom">

<span>⭐ {service.rating}</span>

<button>

Explore

<FaArrowRight/>

</button>

</div>


</div>

);

};

export default ServiceCard;