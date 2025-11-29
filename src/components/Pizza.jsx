// import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPizza, removePizza } from "../slice/pizzaSlice";

const pizza = [
	{
		id: 1,
		img: "/",
		name: "Margherita",
		price: "350",
	},
	{
		id: 2,
		name: "Pepperoni",
		price: "450",
	},
	{
		id: 3,
		name: "Veggie Delight",
		price: "400",
	},
	{
		id: 4,
		name: "BBQ Chicken",
		price: "550",
	},
	{
		id: 5,
		name: "Hawaiian",
		price: "500",
	},
	{
		id: 6,
		name: "Spicy Diablo",
		price: "520",
	},
	{
		id: 7,
		name: "Veggie Delight",
		price: "500",
	},
	{
		id: 8,
		name: "Meat Lover’s",
		price: "650",
	},
	{
		id: 9,
		name: "Supreme",
		price: "500",
	},
	{
		id: 10,
		name: "Seafood Pizza",
		price: "700",
	},
];

const Pizza = () => {
	const dispatch = useDispatch();
	const { items, totalPrice, totalQuantity } = useSelector(
		(state) => state.pizza
	);
	console.log(items, totalPrice, totalQuantity);

	function plusHandler(el) {
		dispatch(addPizza(el));
	}

	function deleteHandler(el) {
		dispatch(removePizza(el));
	}

	return (
		<div className="py-5 bg-red-800 text-white">
			<img width="100%" src="" alt="" />
			<h1 className="text-center text-2xl font-bold ">PIZZA MENU</h1>
			{pizza.map((el) => {
				const findItem = items.find((elem) => elem.id === el.id);
				return (
					<div
						key={el.id}
						className="container flex justify-between border-b-2 items-center">
						<div className="fond-bold text-2xl my-5 ">{el.name}</div>
						<div className="fond-semibold text-2xl">{el.price}KGS</div>
						<div>
							<button
								className="border-2 border-grey-700 px-4 py-2 rounded-xl"
								onClick={() => plusHandler(el)}>
								+
							</button>
							<input
								type="number"
								value={findItem?.quantity || 0}
								readOnly
								className="w-20 text-bold py-2 rounded-xl mx-3 border-2 border-grey-700"
							/>
							<button
								onClick={() => deleteHandler(el)}
								className="border-2 border-grey-700 px-4 py-2 rounded-xl">
								-
							</button>
						</div>{" "}
					</div>
				);
			})}
			<h2 className="text-center text-2xl fond-bold mt-10">
				Количество:{totalQuantity}
			</h2>
		</div>
	);
};

export default Pizza;
