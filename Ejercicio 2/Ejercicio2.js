//1.1 Inserta dinamicamente en un html un div vacio con javascript.
const div = document.createElement('div');
document.body.appendChild(div);

//1.2 Inserta dinamicamente en un html un div que contenga una p con javascript.
const divWithP = document.createElement('div');
const p = document.createElement('p');
divWithP.appendChild(p);
document.body.appendChild(divWithP);

//1.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un loop con javascript.
const divWithSixP = document.createElement('div');
for (let i = 0; i < 6; i++) {
    const loop = document.createElement('p');
    divWithSixP.appendChild(loop);
}
document.body.appendChild(divWithSixP);

//1.4 Inserta dinamicamente con javascript en un html una p con el texto 'Soy dinámico!'.
const pDynamic = document.createElement('p');
pDynamic.textContent = 'Soy dinámico!';
document.body.appendChild(pDynamic);

//1.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
const h2 = document.querySelector('.fn-insert-here');
h2.textContent = 'Wubba Lubba dub dub';

//1.6 Basandote en el siguiente array crea una lista ul > li con los textos del array.
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ul = document.createElement('ul');
for (const app of apps) {
    const li = document.createElement('li');
    li.textContent = app;
    ul.appendChild(li);
}
document.body.appendChild(ul);  

//1.7 Elimina todos los nodos que tengan la clase .fn-remove-me
document.body.classList.remove('fn-remove-me');

//1.8 Inserta una p con el texto 'Voy en medio!' entre los dos div. 
//	Recuerda que no solo puedes insertar elementos con .appendChild.
const pMiddle = document.createElement('p');
pMiddle.textContent = 'Voy en medio!';
const divs = document.querySelectorAll('div');
document.body.insertBefore(pMiddle, divs[1]);

//1.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here
const divsInto = document.querySelectorAll('div.fn-insert-here');
divsInto.forEach(div => {
    const pInside = document.createElement('p');
    pInside.textContent = 'Voy dentro!';
    div.appendChild(pInside);
});
