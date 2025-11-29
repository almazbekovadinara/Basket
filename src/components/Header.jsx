import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router";

const Header = () => {
	const { totalPrice } = useSelector((state) => state.pizza);
	return (
		<div className=" container flex justify-between items-center">
			<div>
				<img
					width="100px"
					src="https://i.pinimg.com/originals/47/4c/ed/474ced1324ead84aa808ac355843a23d.jpg"
					alt="pizza logo"
				/>
			</div>

			<nav className="text-2xl flex gap-5">
				<Link to={"/about"} href="">
					About
				</Link>
				<Link to={"/pizza"} href="">
					Pizza
				</Link>
				<Link to={"/formpizza"} href="">
					Form
				</Link>
				<Link to={"/contact"} href="">
					Contact
				</Link>
			</nav>

			<div>
				<div className="flex items-center">
					<img
						width="100px"
						src="https://i.pinimg.com/originals/af/3e/91/af3e91a9d7db9205bbd38758b316ae86.jpg"
						alt="basket logo"
					/>
					<span className="text-2xl font-bold">{totalPrice}</span>
				</div>
			</div>
		</div>
	);
};

export default Header;
