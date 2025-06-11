
import './Header.scss';

function Header(props){
    return(
        <header>
            <h1>JoinMe</h1>
            <p className="welcome">Welcome {props.loggedInUser}</p>
        </header>
    );
};



export default Header;