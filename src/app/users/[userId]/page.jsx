import Link from 'next/link';
import React from 'react';

const UsersDetailsPage = async ({ params }) => {
    const { userId } = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    const user = await res.json();
    return (
        <div>
            <h3>Users details loading....</h3>
            <div className='text-center border m-10 p-10 rounded-2xl'>
                <h2 className='text-orange-600 font-bold text-2xl'>{user.name}</h2>
                <p>{user.email}</p>
                <p>{user.company.catchPhrase}</p>
                <button className='btn' ><Link href='/users'>Back</Link></button>
            </div>
        </div>
    );
};

export default UsersDetailsPage;