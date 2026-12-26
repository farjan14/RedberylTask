const products = [
    {id:"p2",name:"Lamp",priceCents:900},
    {id:"p1",name:"Desk Lamp",priceCents:900},
    {id:"p3",name:"Chair",priceCents:1200}
];

function selectProducts(products,term,maxCents){

     let result = products.filter((p) => {

        return p.name.toLowerCase().includes(term.trim().toLowerCase())
            && p.priceCents <= maxCents;

    })

    result.sort((a,b)=>{
        return a.priceCents - b.priceCents;
    })

    return result;
}


console.log(selectProducts(products,"Lamp",1200));



