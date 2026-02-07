import { createList, sendRequest, performSearch, filterSection } from "./utils.js";

document.addEventListener(('DOMContentLoaded'),async()=>{
    let myData = await sendRequest();
    let input = document.querySelector('form input');
    let form = document.querySelector('form');
    let sections = document.querySelectorAll('.box');
    let btnReset = document.querySelector('.btn-reset');
    let btnSearch = document.querySelector('button[type="submit"]');    
    let parentContainer = document.querySelector('.container');
    let containerLists = document.querySelector('.container-lists');
    let filters = [];
    btnReset.addEventListener('click', ()=>{ 
        sections.forEach((section)=>section.classList.remove('hidden'))
        input.classList.remove('hidden');
        containerLists.classList.add('hidden');
        btnSearch.classList.remove('hidden');
        if(containerLists.hasChildNodes())
        {
            let kids = containerLists.children;
            Array.from(kids).forEach((kid)=>{kid.remove()});
        }
        filters=[];
    });
    form.addEventListener(('submit'),(e)=>{
        e.preventDefault();
        if(input.value === '')
        {
            window.alert('Please introduce something!');
            return;
        }
        sections.forEach(section=>{
            performSearch(section, myData, input.value);
        })
        })
    input.addEventListener(('input'),()=>{
        sections.forEach(section=>{
            performSearch(section, myData, input.value);
        })
    })
    parentContainer.addEventListener(('click'),(e)=>{
        if(e.target.closest('.list-item'))
        {
            input.classList.add('hidden');
            btnSearch.classList.add('hidden');
            containerLists.classList.remove('hidden');
            let myText = e.target.textContent;
            if(filters.includes(myText)) return;
            filters.push(myText);
            let containerPrincipal = document.createElement('div');
            containerPrincipal.classList.add('container-list');
            containerPrincipal.innerHTML = `<div class="list-item">${myText}</div>
            <section class="wrapper-img">
            <img src="images/icon-remove.svg" class="img-removal" alt="Image with removal">
            </section>`;
            containerLists.append(containerPrincipal);
            sections.forEach((section)=>{
            filterSection(section, myData, filters);
            })
        }
    })
    containerLists.addEventListener(('click'),(e)=>{
        if(e.target.closest('.img-removal'))
        {
            let parent = e.target.closest('.container-list');
            let myText = parent.querySelector('.list-item').textContent;                        
            let index = filters.indexOf(myText);
            if(index === -1) return;
            filters.splice(index, 1);
            parent.remove();
            sections.forEach((section)=>{
            filterSection(section, myData, filters);
            })
        }
    })
    sections.forEach((section)=>{
            let dataset = section.dataset.id;
            let doesItContain = myData.find((data)=>Number(data.id) === Number(dataset));
            if(!doesItContain) return;
            let {logo, company, position, postedAt, contract, location, featured, role, level ,languages, tools} = doesItContain;        
            let isItNew = doesItContain.new;
            section.innerHTML = ` <div class="container-fluid">
                    <div class="container-mt3">
                        <img src="${logo}" alt="Image with photosnap company">
                        <section class="section-fluid">
                            <section class="row">
                                <h3 class="h3">${company}</h3>
                                <span class="span">New!</span>
                                <span class="span black">Featured</span>
                            </section>
                            <section class="row">
                                <h3 class="lead">${position}</h3>
                            </section>
                            <section class="row big-gap">
                                <p class="text-secondary">${postedAt}</p>
                                <p class="text-secondary">${contract}</p>
                                <p class="text-secondary">${location}</p>
                            </section>
                        </section>
                    </div>
                    <ul class="container-mt4">
                    <li class="list-item">${role}</li>
                    <li class="list-item">${level}</li>
                    </ul>
                </div>`;  
            if(!featured)
            {
                let sectionBlack = section.querySelector('.span.black');
                sectionBlack.classList.add('hidden');
                sectionBlack.setAttribute('aria-hidden', 'true');
            }
            if(!isItNew)
            {
                let sectionNew = section.querySelector('.span');
                sectionNew.classList.add('hidden');
                sectionNew.setAttribute('aria-hidden', 'true');
            }
        languages.forEach((language)=>{            
           createList(language, section);
        })
        tools.forEach((tool)=>{
           createList(tool, section);
        })
      
    })
})
