
document.getElementById("myButton").onclick = function() {

    const search = document.getElementById("searchInput").value.toLowerCase();

    const houses = document.getElementsByClassName("house-box");

    if (search == "") {
        alert("Please enter a location or house type");
    }
    else {

        let found = false;

        for (let i = 0; i < houses.length; i++) {

            const house = houses[i].innerText.toLowerCase();

            if (house.includes(search)) {
                houses[i].style.display = "block";
                found = true;
            }
            else {
                houses[i].style.display = "none";
            }
        }

        if (found == false) {
            alert("No houses found!");
        }

    }

};

