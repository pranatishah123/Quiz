let namebox = document.getElementById("name");

let checkName = (event)=>
{
    event.preventDefault(); //FORM HAS DEFAULT PROBLEM TO RELOAD AUTOMATICALLY SO NOT TO OCCUR THIS, THIS FUNCTION HELPS IT//
    console.log(event);
    let name1 = namebox.value ;

    if (name1 === "")
    {
        alert("Name cannot be empty ");
            return;
    }

    localStorage.setItem("naam",name1); //THIS IS USED TO SAVE THE DATA LOCALLY IN WINDOWS THATS Y LOCALSTORAGE IS USED//

    setTimeout( 
        ()=>
        {
            window.location.href="./quiz.html";// REDIRECTS TO NEW PAGE WHEN NAME IS PASSED FROM ONE PAGE TO ANOTHER//
        }    ,2000);
}
checkName();

            