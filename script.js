
    let list_proudact=document.querySelector("#proudact");
    let searchInput=document.querySelector("#search");

    fetch('https://fakestoreapi.com/products')
    .then(pouse=>pouse.json())
    .then(data=>{
      
       function add_products(list=data){

            list_proudact.innerHTML="";

             list.forEach(element => {

            let new_div=document.createElement("div");
            new_div.classList.add("listProuducts");
            new_div.innerHTML=`

            <p>${element.category}</p>
            <img src="${element.image}">
            <h3>${element.title}</h3>
            <span>${element.price}</span> `;
            list_proudact.appendChild(new_div);
           })
       }
       add_products();
       

       searchInput.addEventListener("input",()=>{
        let my_filter=data.filter(p => p.title.toLowerCase().includes(searchInput.value.trim().toLowerCase()))
        add_products(my_filter);
       })
      });

    
  