import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer"; 
import { useState, useEffect } from "react"
import { getContacts } from "../globalfunction";

export const Contact = () => {
    const navigate = useNavigate();
    const { store, dispatch } = useGlobalReducer();

    const [id, setId] = useState(store.selectedContact.id);
    const [name, setName] = useState(store.selectedContact.name);
    const [address, setAddress] = useState(store.selectedContact.address);
    const [phone, setPhone] = useState(store.selectedContact.phone);
    const [email, setEmail] = useState(store.selectedContact.email);

    const resetSelectedContact = () => {
        dispatch({
            type: "select-contact",
            payload: {
                id: "",
                name: "",
                phone: "",
                email: "",
                address: ""
            }
        });
    };

    const postContact = async () => {
        if (!name || !phone || !address || !email) return;

        const body = {
            name,
            phone,
            email,
            address
        };

        let options;

        if (id === "") {
            options = {
                method: "POST",
                headers: {"content-type":"application/json"},
                body: JSON.stringify(body)
            };
            await fetch(store.baseURL + "/agendas/gabrielaFaria/contacts", options);
        } else {
            options = {
                method: "PUT",
                headers: {"content-type":"application/json"},
                body: JSON.stringify(body)
            };
            await fetch(store.baseURL + "/agendas/gabrielaFaria/contacts/" + id, options);
        }

        getContacts(store.baseURL, dispatch);
        navigate("/");
    };

    useEffect(() => {
        getContacts(store.baseURL, dispatch);
        resetSelectedContact();
    }, []);

    return (
        <div className="contact-page-wrapper">
            <div className="contact-form-card">
                <h1 className="contact-title">
                    {id === "" ? "💖 Create New Contact" : "💛 Edit Contact"}
                </h1>

                <form className="contact-form">
                    
                    <input 
                        type="text" 
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="contact-input"
                    />

                    <input 
                        type="text" 
                        placeholder="Address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="contact-input"
                    />

                    <input 
                        type="tel"
                        placeholder="(xxx) xxx-xxxx"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="contact-input"
                    />

                    <input 
                        type="email"
                        placeholder="someone@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="contact-input"
                    />

                    <button 
                        type="button"
                        onClick={postContact}
                        className={
                            id === "" ? "contact-submit add" : "contact-submit edit"
                        }
                    >
                        {id === "" ? "✨ Save Contact" : "🔧 Update Contact"}
                    </button>
                </form>
            </div>
        </div>
    );
};
