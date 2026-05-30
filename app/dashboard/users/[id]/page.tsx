
const UserDetails = async({ params }: { params: Promise<{ id: string }>}) => {
    const { id } = await params;

    return (
        <div>
            <h1> User Details page</h1>
            <h2> User ID: {id}</h2> 
        </div>
    )
}

export default UserDetails;