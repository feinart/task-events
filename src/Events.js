export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';

    button.addEventListener('click', () => {
        button.remove();
    });

    document.body.append(button);
}

export function createArrList(arr) {
    const ul = document.createElement('ul');

    arr.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;

        li.addEventListener('mouseover', () => {
            li.setAttribute('title', li.textContent);
        });

        ul.append(li);
    });

    document.body.append(ul);
}

export function createLink() {
    const link = document.createElement('a');
    link.href = 'https://tensor.ru/';
    link.textContent = 'tensor';

    let firstClick = true;

    link.addEventListener('click', (event) => {
        if (firstClick) {
            event.preventDefault();
            link.textContent += ` ${link.href}`;
            firstClick = false;
        }
    });

    document.body.append(link);
}

export function createList() {
    const ul = document.createElement('ul');

    const li = document.createElement('li');
    li.textContent = 'Пункт';

    ul.append(li);

    ul.addEventListener('click', (event) => {
        if (event.target.tagName === 'LI') {
            event.target.textContent += '!';
        }
    });

    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    button.addEventListener('click', () => {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        ul.append(newLi);
    });

    document.body.append(ul, button);
}
