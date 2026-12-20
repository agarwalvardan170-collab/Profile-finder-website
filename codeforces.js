const card1 = document.querySelector(".card1");
const name = document.getElementById("name");
const img = document.querySelector(".img");
const username = document.querySelector(".heading");
const bio = document.querySelector(".bio");
const rank= document.querySelector(".rank");
const friend = document.querySelector(".friends");
const contribute = document.querySelector(".contribute");
const rating = document.querySelector(".rating");
const maxrating = document.querySelector(".maxrating");
const joined = document.querySelector(".joined");
const codeforces = document.querySelector(".codeforcesprofile");
const cont = document.querySelector(".card1");
const srchbtn = document.querySelector(".search");
card1.style.display = "none";
async function consume(user1) {
    try {
        srchbtn.innerText = "Searching...";
        srchbtn.disabled = true;
        const url = `https://codeforces.com/api/user.info?handles=${user1.value.trim()}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("User Not Found");
        }
        
        card1.style.display="block";
        const data = await response.json();
         console.log(data);
         const user =data.result[0];
        img.src = user.avatar;
        img.style.width = '150px';
        img.style.height = '150px';
        username.innerText = user.firstName + user.lastName;
        bio.innerText = user.country || "No bio available";

        rank.innerText = `Rank: ${user.rank}`;
        
        friend.innerText = `Friends: ${user.friendOfCount}`;
        contribute.innerText = `Contribution: ${user.contribution}`;
        rating.innerText = `Rating: ${user.rating}`;
        maxrating.innerText = `MaxRating: ${user.maxRating}`;


        const link = document.createElement("a");
        link.href =`https://codeforces.com/profile/${user1.value.trim()}`;
        link.target = "_blank";
        link.innerText = "Visit codeforces Profile";

        codeforces.replaceChildren(link);

    }
    catch(error) {
        alert(error.message);
    }
    finally {
        srchbtn.innerText = "Search";
        srchbtn.disabled = false;
    }
}

function validate(name) {
    if(name.value.trim() === "") {
        alert("Please fill the details");
        return false;
    }

    return true;
}

srchbtn.addEventListener("click", () => {
    if(validate(name)) {
        consume(name);
    }
});
