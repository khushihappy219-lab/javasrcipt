let Getdata=async()=>{
    let api="https://jsonplaceholder.typicode.com/posts"
    let res= await fetch(api)
    let data = await res.json()
    console.log(data)
}
Getdata()
let getdata = document.getElementById("khushi").innerHTML = "Hi";
khushi.data( (e)=>
{
    sid.innerHTML  += `
    <div>
    <h2 class="khushi"> ${e.userid}</h2>
    <p> ${e.id} </p>
    <p> ${e.title} </p>

</div>

    
    `
}
)