const card1 = document.querySelector(".card1");
const name = document.getElementById("name");
const img = document.querySelector(".img");
const username = document.querySelector(".heading");
const bio = document.querySelector(".bio");
const repos = document.querySelector(".repos");
const followings = document.querySelector(".following");
const followers = document.querySelector(".follower");
const joined = document.querySelector(".joined");
const github = document.querySelector(".githubprofile");
const cont = document.querySelector(".card1");
const srchbtn = document.querySelector(".search");
card1.style.display = "none";
async function consume(user) {
    try {
        srchbtn.innerText = "Searching...";
        srchbtn.disabled = true;
        const url = `https://api.github.com/users/${user.value.trim()}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("User Not Found");
        }
        card1.style.display="block";
        const data = await response.json();

        img.src = data.avatar_url;
        img.style.width = '150px';
        img.style.height = '150px';
        username.innerText = data.login;
        bio.innerText = data.bio || "No bio available";

        repos.innerText = `Repositories: ${data.public_repos}`;
        
        followings.innerText = `Following: ${data.following}`;
        followers.innerText = `Followers: ${data.followers}`;

        joined.innerText = `Joined: ${new Date(data.created_at).toLocaleDateString()}`;

        const link = document.createElement("a");
        link.href = data.html_url;
        link.target = "_blank";
        link.innerText = "Visit GitHub Profile";

        github.replaceChildren(link);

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

/////////////////////////// OLDER VERSION OF API //////////
//  const xhr = new XMLHttpRequest();
//   const api = 'https://api.github.com/users/agarwalvardan170-collab';
//   xhr.open("GET",api,true);
//   console.log("hii 1");
//   xhr.onreadystatechange = function(){
//     console.log(xhr.readyState);
//      console.log("hii 2");
//     if(xhr.readyState===4){
//       const data = JSON.parse(this.responseText);
//       console.log(data);
//       const div = document.querySelector("div");
//       div.innerText = `
//           Name: ${data.name}
//           Followers: ${data.followers}
//           Profile URL: ${data.html_url}
//         `;
// const img = document.createElement("img");
// img.src=data.avatar_url;
// img.alt=data.name;
// img.style.width = "150px";
// img.style.height="150px";
// div.appendChild(img);
// }}
//   xhr.send();