const expenseForm=document.getElementById("expenseForm");
const expenseList=document.getElementById("expenseList");

expenseForm.addEventListener("submit",function(event){

    event.preventDefault(); //stop page from refreshing
    const description=document.getElementById("description").value;
    const category=document.getElementById("category").value;
    const amount=document.getElementById("amount").value;

    if(description&&category&&!isNaN(amount)){  //check if all fields are filled and amount is a number

        // Create a new row in the table
        const newRow=document.createElement("tr");

        newRow.innerHTML=`<td>${description}</td><td>${category}</td><td>${amount}</td>`
        expenseList.appendChild(newRow);


        // Clear the input fields
        document.getElementById("description").value=""
        document.getElementById("category").value=""
        document.getElementById("amount").value=""
        
    }else{
        alert("please fill all  fields with the valid data")
    }
})