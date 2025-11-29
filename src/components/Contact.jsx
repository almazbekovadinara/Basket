import React from "react";

const Contact = () => {
	return (
		<div className="container bg-red-800 text-white">
			<div>
				<h1 className="text-center font-bold py-7">Contact</h1>
				<div className="flex justify-around items-center h-[300px]">
					<div className="">
						<img
							className="w-10"
							src="https://i.pinimg.com/originals/74/fe/f2/74fef23e2e02b874f883b8fbd3847cc8.png"
							alt=""
						/>
						<h3 className="fond-bold ">Number phone</h3>
						<p>0700-000-000</p>
					</div>
					<div>
						<img
							className="w-10"
							src="https://top-valenki.ru/userfiles/email_4096_black.png"
							alt=""
						/>
						<h3 className="fond-bold ">Email</h3>
						<p>abcd@gmail.com</p>
					</div>
					<div>
						<img
							className="w-10"
							src="https://i.pinimg.com/originals/4e/65/8f/4e658f22673cf71046bb11ec9a00c6ff.png"
							alt=""
						/>
						<h3 className="fond-bold ">Addess</h3>
						<p>Parish</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Contact;
