import Link from 'next/link';
import React from 'react';


export const metadata = {
  title: 'All users',
  description: '...',
}

const UsersPage = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();
    return (
        <div>
            <h3 className='my-4 text-center text-4xl font-bold'>This is users page</h3>
            <div className='ml-4 grid grid-cols-4 gap-4'>
                {
                    users.map(user => <div key={user.id} className="card bg-primary text-primary-content w-96">
                        <div className="card-body">
                            <h2 className="card-title">{user.name}</h2>
                            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                            <div className="card-actions justify-end">
                                <Link href={`/users/${user.id}`}>
                                    <button className='btn'>Show Details</button>
                                </Link>
                            </div>
                        </div>
                    </div>)
                }
            </div>
        </div>
    );
};

export default UsersPage;