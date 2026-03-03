const Task1=()=>{
    let users=[
        {
            username:"sunadri",
            gender:"female",
            img_url:"https://i.pinimg.com/1200x/d5/ca/de/d5cade9fd271a5681c998073354e7f62.jpg"
        },
        {
            username:"tinku",
            gender:"male",
             img_url:"https://i.pinimg.com/736x/e7/1d/22/e71d2216b88bc7937532f512bbaddb6b.jpg"
        },
        {
            username:"mala",
            gender:"female",
             img_url:"https://i.pinimg.com/736x/41/b9/e4/41b9e4ad8bf71be1bca26845723f880c.jpg"
        }
    ]
    return(
        <div>
            {
           users.map((u)=>{
            return <div className="card">
                <div className="img"> 
                    <img src={u.img_url} alt={u.username} />
                </div>

                <div className="text">
                    <h2>{u.username}</h2>
                    <p>{u.gender}</p>
                </div>
            </div>
           })
           }
        </div>

    )
}
export default Task1