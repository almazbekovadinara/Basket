import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
	items: [],
	totalPrice: 0,
	totalQuantity: 0,
};

// const totalSom = (state) =>
// 	state.items.reducer((acc, el) => acc + el.quantity * el.price);
export const pizzaSlice = createSlice({
	name: "pizza",
	initialState,
	reducers: {
		addPizza: (state, actions) => {
			console.log(actions.payload);
			const extining = state?.items?.find((el) => el.id === actions.payload.id);
			console.log(extining);

			if (extining) {
				extining.quantity += 1;
			} else {
				state.items.push({
					...actions.payload,
					quantity: 1,
					price: Number(actions.payload.price),
				});
			}
			state.totalPrice = state.items.reduce(
				(acc, el) => acc + el.price * el.quantity,
				0
			);
			state.totalQuantity = state.items.reduce(
				(sum, el) => sum + el.quantity,
				0
			);
		},
		removePizza: (state, actions) => {
			const exciting = state.items.find((el) => el.id === actions.payload.id);

			if (!exciting) {
				return;
			} else {
				exciting.quantity > 0 ? (exciting.quantity -= 1) : exciting;

				state.totalPrice = state.items.reduce(
					(acc, el) => acc + el.price * el.quantity,
					0
				);

				state.totalQuantity = state.items.reduce(
					(acc, el) => acc + el.quantity,
					0
				);
			}
		},
	},
});

export const { addPizza, removePizza } = pizzaSlice.actions;

export const pizzaReducer = pizzaSlice.reducer;
