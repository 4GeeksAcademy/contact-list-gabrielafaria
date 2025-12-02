export const getContacts = (baseURL,dispatch) => {
    fetch(baseURL + "/agendas/gabrielaFaria/contacts")
    .then( (response)=> response.json())
    .then(
        (data) =>{
            dispatch({
                type: "set-contacts",
                payload: data.contacts
            })
        }
    )
}