import "./Nav.css"
import { useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
interface navprops{
    logo:string,
    sec:Array<string>
}
const Nav = ({logo,sec}:navprops) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
    <nav className="navbar container">
        <img src={logo} alt="any" />
        <div className={`nav-links ${isOpen ? "open" : "" }  `}>

        <ul className={isOpen ? "open" : "" }>
            {sec.map((item, index) =>{
                return (<li key={index}><a href={`# ${item}`}>{item}</a></li>)
            })}
        </ul>
        <button>Login</button>
        </div>
            <div className="menu-icons" onClick={toggleMenu}>
              {isOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
            </div>
    </nav>
  )
}

export default Nav


