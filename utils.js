export async function sendRequest()
{
  try{  let req = await fetch('data.json');
    let data = await req.json();
    return data;
  }catch(error)
  {
    console.log(error);
  }
}
export function createList(item, section)
{
   if(!item) return;
   let li = document.createElement('li');
   li.classList.add('list-item');
   li.textContent = item;
   let containerList = section.querySelector('.container-mt4');
   containerList.append(li);
}
export function performSearch(section, myData, myValue)
{
    let doesItContain = myData.find((data)=>data.id === Number(section.dataset.id));                                     
    if(!doesItContain) return; 
    let myInput = [...doesItContain.tools, doesItContain.company, doesItContain.position, doesItContain.role, doesItContain.level, doesItContain.contract, doesItContain.location, ...doesItContain.languages];            
    let isItContained = myInput.some(field=>{
    return field.toLowerCase().includes(myValue.toLowerCase());
    })                
    section.classList.toggle('hidden', !isItContained);    
}
export function filterSection(section, myData, filters)
{
   let doesItContain = myData.find((data)=>data.id === Number(section.dataset.id));                                     
   if(!doesItContain) return; 
   let myInput = [...doesItContain.tools, doesItContain.role, doesItContain.level, ...doesItContain.languages]; 
   let isVisible = filters.every((f)=>{return myInput.includes(f)});                
   section.classList.toggle('hidden', !isVisible);
}