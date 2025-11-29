import { useFormik } from "formik";
import React from "react";
import { toast, ToastContainer } from "react-toastify";
import * as Yup from "yup";

const FormPizza = () => {
	const formik = useFormik({
		initialValues: {
			name: "",
			email: "",
			password: "",
			number: "",
		},
		validationSchema: Yup.object({
			name: Yup.string()
				.min(2, "Name must be at least 2 characters")
				.required("Name is required"),
			email: Yup.string()
				.email("Invalid email format")
				.required("Email is required"),
			password: Yup.string()
				.min(8, "Password must be at least 8 characters")
				.matches(/[A-Z]/, "Password must contain at least one uppercase letter")
				.matches(/[a-z]/, "Password must contain at least one lowercase letter")
				.matches(/\d/, "Password must contain at least one number")
				.matches(
					/[1@H$%^8*]/,
					"Password must contain at least one special character"
				)
				.required("Password is required"),
			number: Yup.string()
				// .min(12, "Card details must be at least 12 numbers")
				.matches(/\d/, "Password must contain at least one number")
				.required("Card details are required"),
		}),
		onSubmit: () => {
			toast("Данные успешно отправлено!");
		},
	});
	return (
		// <div className="container relative p-10 bg-red-900 text-white">
		// 	<h1 className="text-2xl fond-bold text-center pb-10">Account</h1>
		// 	<form onSubmit={formik.handleSubmit} action="" className="flex flex-col ">
		// 		<img
		// 			width="100%"
		// 			src="https://img.freepik.com/free-photo/tasty-vegetarian-pizza-copy-space_23-2148516974.jpg?semt=ais_hybrid&w=740&q=80"
		// 			alt=""
		// 		/>
		// 		<input
		// 			onChange={formik.handleChange}
		// 			value={formik.values.name}
		// 			id="name"
		// 			name="name"
		// 			type="name"
		// 			placeholder="name"
		// 			className="py-3 border-2 border-none  my-2 rounded-lg px-2 text-amber-200 bg-[#945207d7]"
		// 		/>

		// 		{formik.errors.name && (
		// 			<p className="text-red-700">{formik.errors.name}</p>
		// 		)}

		// 		<input
		// 			onChange={formik.handleChange}
		// 			value={formik.values.email}
		// 			id="email"
		// 			name="email"
		// 			type="email"
		// 			placeholder="email"
		// 			className="py-3 border-2 border-none my-2 rounded-lg px-2  text-amber-200 bg-[#945207d7]"
		// 		/>
		// 		{formik.errors.email && (
		// 			<p className="text-red-700">{formik.errors.email}</p>
		// 		)}

		// 		<input
		// 			onChange={formik.handleChange}
		// 			value={formik.values.password}
		// 			id="password"
		// 			name="password"
		// 			type="password"
		// 			placeholder="password"
		// 			className="py-3 border-2 border-none my-2 rounded-lg px-2  text-amber-200 bg-[#945207d7]"
		// 		/>
		// 		{formik.errors.password && (
		// 			<p className="text-red-700">{formik.errors.password}</p>
		// 		)}

		// 		<input
		// 			onChange={formik.handleChange}
		// 			value={formik.values.number}
		// 			id="number"
		// 			name="number"
		// 			type="number"
		// 			placeholder="number"
		// 			className="py-3 border-2 border-none my-2 rounded-lg px-2  text-amber-200 bg-[#945207d7]"
		// 		/>
		// 		{formik.errors.number && (
		// 			<p className="text-red-700">{formik.errors.number}</p>
		// 		)}

		// 		<button
		// 			type="submit"
		// 			className="py-3 border-2 border-none my-2 rounded-lg px-2  text-amber-200 bg-[#da8625d7]">
		// 			send
		// 		</button>
		// 	</form>
		// 	<ToastContainer />
		// </div>

		<div className="container h-[620px] p-7 bg-red-900 text-white">
			<h1 className="text-2xl fond-bold text-center pb-10">Account</h1>

			<div className="relative w-full ">
				<img
					className="w-full h-[500px] object-cover rounded-lg"
					src="https://avatars.mds.yandex.net/i?id=c52fab498163120f6390046b7a374bb7_l-5243680-images-thumbs&n=13"
					alt=""
				/>

				<form
					onSubmit={formik.handleSubmit}
					className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                 bg-[#00000090] backdrop-blur-md p-5 rounded-lg w-[70%]">
					<input
						onChange={formik.handleChange}
						value={formik.values.name}
						name="name"
						placeholder="name"
						className="py-3 my-2 rounded-lg px-2 w-full text-amber-200 bg-[#945207d7]"
					/>
					{formik.errors.name && (
						<p className="text-red-700">{formik.errors.name}</p>
					)}

					<input
						onChange={formik.handleChange}
						value={formik.values.email}
						name="email"
						placeholder="email"
						className="py-3 my-2 rounded-lg px-2 w-full text-amber-200 bg-[#945207d7]"
					/>
					{formik.errors.email && (
						<p className="text-red-700">{formik.errors.email}</p>
					)}

					<input
						onChange={formik.handleChange}
						value={formik.values.password}
						name="password"
						type="password"
						placeholder="password"
						className="py-3 my-2 rounded-lg px-2 w-full text-amber-200 bg-[#945207d7]"
					/>
					{formik.errors.password && (
						<p className="text-red-700">{formik.errors.password}</p>
					)}

					<input
						onChange={formik.handleChange}
						value={formik.values.number}
						name="number"
						type="number"
						placeholder="number"
						className="py-3 my-2 rounded-lg px-2 w-full text-amber-200 bg-[#945207d7]"
					/>
					{formik.errors.number && (
						<p className="text-red-700">{formik.errors.number}</p>
					)}

					<button className="py-3 my-2 rounded-lg px-2 w-full bg-[#da8625d7]">
						send
					</button>
				</form>
			</div>

			<ToastContainer />
		</div>
	);
};

export default FormPizza;
