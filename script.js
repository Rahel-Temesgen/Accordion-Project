const titles = document.querySelectorAll('.title');
const btns = document.querySelectorAll('.btn');
const contents = document.querySelectorAll('.content');

const titlesList = Array.from(titles);
const btnsList = Array.from(btns);
const contentsList = Array.from(contents);

// titlesList.forEach(title => {
//     title
// })

for (let i=0; i<titlesList.length; i++) {
    titlesList[i].addEventListener('click', () => {
        contentsList[i].classList.toggle('content');

        if (btnsList[i].textContent === '-') {
            btnsList[i].textContent = '+';
        } else {
            btnsList[i].textContent = '-';
        }
    });

    btnsList[i].addEventListener('click', () => {
        contentsList[i].classList.toggle('content');

        if (btnsList[i].textContent === '-') {
            btnsList[i].textContent = '+';
        } else {
            btnsList[i].textContent = '-';
        }
    })
}


