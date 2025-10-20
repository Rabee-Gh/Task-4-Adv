
import "./HowItWorks.css";

type Step = {
  title: string;
  description: string;
  icon: string; 
};

const steps: Step[] = [
  {
    title: "Search Apartment",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae.",
    icon: "/Task-4-Adv/assets/Frame.svg",
  },
  {
    title: "Select Apartment",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae.",
        icon: "/Task-4-Adv/assets/Frame1.svg",

  },
  {
    title: "Confirm Apartment",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae.",
        icon: "/Task-4-Adv/assets/Frame3.svg",

  },
];

function HowItWorks() {
  return (
    <div className="how-it-works container">
      <div className="steps">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`step ${index === 1 ? "active" : ""}`} // العنصر الثاني مفعّل
          >
            <div className="icon">
              <img src={`${step.icon}`} alt={step.title} />
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HowItWorks;
