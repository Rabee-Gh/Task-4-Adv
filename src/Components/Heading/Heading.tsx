import "./Heading.css"
interface headprops{
  heading: string,
  subheading: string
}
const Heading = ({heading , subheading}:headprops) => {
  return (
    <div className="heading container">
        <h2 className="title">{heading}</h2>
        <p className="subtitle">
        {subheading}
      </p>
    </div>
  )
}

export default Heading