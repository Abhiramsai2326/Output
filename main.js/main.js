const ACCESS_CONTROLS_DATA =[
    {category : 'NRI' , subcategory: 'Adress update', field: 'Address', type: 'No Access' , masking: 'xxxx xxxx xxx xx'},
    {category : 'NRI' , subcategory: 'Adress update', field: 'Address', type: 'No Access' , masking: 'xxxx xxxx xxx xx'},  
    {category : 'Corparate' , subcategory: 'Stop Check', field: 'Name', type: 'No Access' , masking: 'xxxx xxxx xxx xx'},
    {category : 'Corparate' , subcategory: 'Stop Check', field: 'DOB', type: 'No Access' , masking: 'xxxx xxxx xxx xx'},
    {category : 'NRI' , subcategory: 'Adress update', field: 'Accound number', type: 'No Access' , masking: 'xxxx xxxx xxx xx'},
     {category : 'NRI' , subcategory: 'stop Check', field: 'Adhar Number', type: 'No Access' , masking: 'xxxx xxxx xxx xx'},
      {category : 'NRI' , subcategory: 'Adress update', field: 'Related Party', type: 'No Access' , masking: 'xxxx xxxx xxx xx'},  

];

document.addEventListener('DOMContentLoaded',()=> {
    const tableBody=document.querySelector("#accessControlsTable tbody");
    const searchBtn=document.getElementById('searchBtn')
    const clearBtn=document.getElementById('clearBtn');
    const caseCategoryContainer= document.getElementById('caseCategoryContainer')
    const caseSubcategoryContainer=document.getElementById('caseSubcategoryContainer');
})

function renderTable(data){
    tableBody.innerHTML=''

    if(data.length===0){
        re
    }
}