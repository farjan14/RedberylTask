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

    return result
}

// console.log(selectProducts(products,search.value,900));


let search = document.getElementById("search");
let productsList = document.getElementById("productsList");
function productCatelog(){

    let result = selectProducts(products,search.value,1200)

    productsList.innerHTML = "";

    if (result.length === 0) {
        productsList.innerHTML = "<li>No matching products</li>";
        return
    }

    result.forEach((p) => {

        let li = document.createElement("li");
        li.innerText = p.name + " " + p.priceCents;
        li.dataset.id = p.id;


        productsList.appendChild(li);

    });
}

search.addEventListener("input", productCatelog);


let success = document.getElementById("success")
async function getProducts(products) {

   try{
    let result = await fetch("get/api/products")
    let data =  await result.json()
    // console.log(data);
    success.innerText="sucess";
   }
   catch{

    // console.log("failed to fetch....");
    success.innerText="failed to fetch...";
    
   }
    
    
}