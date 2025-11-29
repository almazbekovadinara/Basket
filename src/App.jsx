import { Route, Routes } from "react-router";
import "./App.css";
import FormPizza from "./components/FormPizza";
import Header from "./components/Header";
import Pizza from "./components/Pizza";
import About from "./components/About";
import NotFound from "./components/notFound";
import Contact from "./components/Contact";

function App() {
	return (
		<>
			<Header />
			<Routes>
				<Route path="/formpizza" element={<FormPizza />} />
				<Route path="/*" element={<NotFound />} />
				<Route path="/about" element={<About />} />
				<Route path="/pizza" element={<Pizza />} />
				<Route path="/contact" element={<Contact />} />
			</Routes>
		</>
	);
}

export default App;
