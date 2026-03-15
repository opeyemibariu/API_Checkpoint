import axios from 'axios'
import { useEffect, useState } from 'react'



export default function UserList() {

    function User({user}) {
        return (
            <div className='overall'>
                <h2 className='the-name'>{user.name}</h2>
                <div className='small-container'>
                    <div className='each-first'>
                        <p>Username: {user.username}</p>
                        <p>Email: {user.email}</p>
                        <p>Phone: {user.phone}</p>
                    </div>
                    <div className='each-second'>
                        <p>Website: {user.website}</p>
                        <p>Company: {user.company.name}</p>
                        <p>City: {user.address.city}</p>
                    </div>
                </div>
            </div>
        )
    }

    const [ listOfUser, setListOfUser ] = useState([])
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then(result => {setListOfUser(result.data)})
    }, [])

    return (
        listOfUser.map(user => <User key={user.id} user={user} />)
    )
}
