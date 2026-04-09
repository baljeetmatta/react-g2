const Products=()=>{
    const products=[{
        "title":"First Product",
        "price":200,
        "image":"https://picsum.photos/200?random=1"
    },{
        "title":"Secnd Product",
        "price":200,
         "image":"https://picsum.photos/200?random=2"
    },{
        "title":"First Product",
        "price":200,
         "image":"https://picsum.photos/200?random=3"
    }
]
return(

    <>
    <div className="row">
    {
        products.map((item)=>{
            return (
                <div>
                    <img src={item.image}/> 
                    <h3>{item.title}</h3>
                    <div>{item.price}</div>
                </div>
            )
        })

    }
    </div>
    
    
    </>
)

}
export default Products;