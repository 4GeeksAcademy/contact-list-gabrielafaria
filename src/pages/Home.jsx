import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer"; 
import { useEffect } from "react"
import { ContactCard } from "../components/ContactCard";
import { getContacts } from "../globalfunction";

export const Home = () => {
	const {store, dispatch} = useGlobalReducer();

	const getAgendas = async () => {
		await fetch(store.baseURL + "/agendas")
		.then(res => res.json())
		.then(data =>{
			if(!data.agendas.some(agenda => agenda.slug === "gabrielaFaria")){
				postAgenda();
			}
		})
	};

	const postAgenda = async () => {
		let options = {
			method: "POST",
			headers: {"content-type":"application/json"},
			body: JSON.stringify({ "slug": "gabrielaFaria" })
		}
		await fetch(store.baseURL + "/agendas/gabrielaFaria", options)
		.then(res => res.json())
	};

	const showContacts = () => {
		return (
			<ul className="list-group cute-list">
				{store.contacts.length > 0
					? store.contacts.map((contact,index)=>(
						<li className="list-group-item border-0 p-3" key={index}>
							<ContactCard
								name={contact.name}
								address={contact.address}
								phone={contact.phone}
								email={contact.email}
								contactID={contact.id}
							/>
						</li>
					))
					: <p className="no-contacts">No contacts yet 😿</p>
				}
			</ul>
		);
	};

	useEffect(() => {
		getAgendas();
		getContacts(store.baseURL, dispatch);
	},[]);

	return (
		<div className="home-container text-center mt-5">
			<h1 className="page-title">📒 Contact List</h1>

			<Link to="/contact">
				<button className="btn cute-btn mt-4">
					➕ Add New Contact
				</button>
			</Link>

			<div className="contact-wrapper mt-5">
				{showContacts()}
			</div>
		</div>
	);
};
