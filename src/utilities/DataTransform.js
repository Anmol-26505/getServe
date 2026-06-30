
const services = [
  "doctor",
  "plumber",
  "electrician",
  "barber",
  "cleaner",
  "cook",
  "carpenter",
  "painter",
  "mechanic",
  "ac-repair",
];


const transformProviders = (users) => {
  return users.map((user,index) => {
    const serviceIndex = Math.floor(index / 10);
    return {
    service: services[serviceIndex],
      id: user.login.uuid,
      name: `${user.name.first} ${user.name.last}`,
      image: user.picture.large,
      experience: Math.floor(Math.random() * 15) + 1,
      rating: (4.2 + Math.random() * 0.8).toFixed(1),
      price: Math.floor(Math.random() * 700) + 300,
      city: user.location.city,
      phone: user.phone,
    };
  });
};
export default transformProviders;
