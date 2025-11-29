import React from "react";

const About = () => {
	return (
		<div className=" bg-red-800 h-[600px]">
			<div className="container">
				<h1 className="text-center font-bold py-10 text-white">ABOUT US </h1>
				<div className="flex gap-10 items-center">
					<img
						className="w-[350px]"
						src="https://avatars.mds.yandex.net/i?id=b064a42ca42873a85db0218b64731add_l-5869368-images-thumbs&ref=rim&n=13&w=1080&h=1080"
						alt=""
					/>
					<p className="text-white">
						We believe that pizza is more than just food — it is an art that
						brings together warmth, care, and true flavor. That’s why every
						pizza we make is crafted from fresh, natural ingredients,
						daily-prepared dough, and our signature recipes. Our mission is to
						introduce authentic Italian pizza culture to Kyrgyzstan while
						creating a friendly, welcoming atmosphere for every guest. We want
						everyone who visits us to feel the comfort of home. For us, the most
						important things are quality and customer satisfaction. That’s why
						we carefully prepare every order and deliver your pizza hot, fresh,
						and full of its original flavor. We believe that good pizza creates
						good moments. And we are always happy to share those moments with
						you!
					</p>
				</div>
			</div>
		</div>
	);
};

export default About;
