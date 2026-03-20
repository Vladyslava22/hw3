const usersBox = document.querySelector('.users-box');

for (const user of usersList) {
    const userBlock = document.createElement('div');
    userBlock.classList.add('user-block');

    userBlock.innerHTML = `<h2>${user.id} – ${user.name} – ${user.username}</h2>
    <h3>${user.email} – ${user.phone}</h3>

    <div class="address-block">
        <p>City – ${user.address.city}</p>
        <p>Street – ${user.address.street}</p>
        <p>Suite – ${user.address.suite}</p>
        <p>Zip code – ${user.address.zipcode}</p>
    </div>
    ;`


    usersBox.appendChild(userBlock);
}

