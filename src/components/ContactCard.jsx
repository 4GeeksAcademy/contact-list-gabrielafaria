import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faLocationDot, faEnvelope, faPencil, faTrashCan } from '@fortawesome/free-solid-svg-icons';
import useGlobalReducer from "../hooks/useGlobalReducer"; 
import { useNavigate } from "react-router-dom";
import { getContacts } from "../globalfunction";

export const ContactCard = (props) => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    // Deletes contact from API
    const deleteContact = async (contactID) => {
        let options = {
            method: "DELETE"
        };
        try {
            console.log("Deleted Contact:", contactID);
            await fetch(store.baseURL + "/agendas/gabrielaFaria/contacts/" + contactID, options)
                .then(() => {
                    console.log("Deleted contact successfully");
                    getContacts(store.baseURL, dispatch);
                });
        } catch (error) {
            console.log("Error deleting contact:", error);
        }
    };

    // Loads edit view
    const editContact = () => {
        dispatch({
            type: "select-contact",
            payload: {
                id: props.contactID,
                name: props.name,
                phone: props.phone,
                email: props.email,
                address: props.address
            }
        });
        navigate("/contact");
    };

    return (
        <div className="row contact-card">
            <div className="col-4 d-flex justify-content-center align-items-center">
                <img
                    className="pfpic"
                    src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
                    alt="profile"
                />
            </div>

            <div className="col-6 text-start contact-info">
                <h1 className="contact-name">{props.name}</h1>
                <p><FontAwesomeIcon icon={faLocationDot} />{props.address}</p>
                <p><FontAwesomeIcon icon={faPhone} />{props.phone}</p>
                <p><FontAwesomeIcon icon={faEnvelope} />{props.email}</p>
            </div>

            <div className="col-2 d-flex flex-column justify-content-center">
                <button className="iconButton" onClick={editContact}>
                    <FontAwesomeIcon icon={faPencil} />
                </button>
                <button className="iconButton" onClick={() => deleteContact(props.contactID)}>
                    <FontAwesomeIcon icon={faTrashCan} />
                </button>
            </div>
        </div>
    );
};
