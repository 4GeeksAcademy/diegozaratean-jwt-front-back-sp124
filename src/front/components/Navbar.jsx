import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";  // Custom hook for accessing the global state.
import { useNavigate } from "react-router-dom";

export const Navbar = () => {

	const { store, dispatch } = useGlobalReducer()

	const navigate = useNavigate()

	function logout(){
		console.log("logout")
		// cambiar auth en store false
		 dispatch({
                        type: "set_auth", 
                        payload: false
                    })
		// redireccionar a home
		navigate("/")

		// eliminar token
		localStorage.removeItem("token");
	}
	

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">React Boilerplate</span>
				</Link>
				{store.auth ? <button className="btn btn-primary" onClick={logout}>logout</button>: null}
				
				<div className="ml-auto">
					<Link to="/">
						<button className="btn btn-primary" onClick={()=>{
							// cambiar auth en store false
							dispatch({
											type: "set_auth", 
											payload: false
										})
							// eliminar token
							localStorage.removeItem("token");
						}}>logout 2</button>
					</Link>
				</div>

				<div className="ml-auto">
					<Link to="/demo">
						<button className="btn btn-primary">Check the Context in action</button>
					</Link>
				</div>
			</div>
		</nav>
	);
};