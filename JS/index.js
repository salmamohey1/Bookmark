var bookmarkName = document.getElementById("bookmarkName");
var websiteURL = document.getElementById("websiteURL");
var submitBtn = document.getElementById("submitBtn");
var insertbook = document.getElementById("insertbook");
var warningtab = document.getElementById("warningtab");

var booklist = [];
if (localStorage.getItem("book")) {
    booklist = JSON.parse(localStorage.getItem("book"));
    displaybooks();
}

var nameRegex = /^\w{3,}(\s+\w+)*$/;
var urlRegex = /^((?:https?:\/\/)?(?:www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})(?:\/[^\s]*)?$/;

bookmarkName.addEventListener("input", function () {
    validateInput(bookmarkName, nameRegex, "checkbook");
});

websiteURL.addEventListener("input", function () {
    validateInput(websiteURL, urlRegex, "checkURL");
});

function validateInput(element, regex, iconId) {
    if (regex.test(element.value)) {
        document.getElementById(iconId).innerHTML = `
      <span class="fw-bolder fs-4 ms-2" style="color: green;">
        <i class="fa-solid fa-check"></i>
      </span>`;
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
    } else {
        document.getElementById(iconId).innerHTML = `
      <span class="fw-bolder fs-4 ms-2" style="color: red;">
        <i class="fa-solid fa-xmark"></i>
      </span>`;
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
    }
}
submitBtn.addEventListener("click", function () {
    if (
        bookmarkName.classList.contains("is-valid") &&
        websiteURL.classList.contains("is-valid")
    ) {
        var newBook = {
            bName: capitalize(bookmarkName.value.trim()),
            wURL: websiteURL.value.trim(),
        };
        booklist.push(newBook);
        localStorage.setItem("book", JSON.stringify(booklist));
        displaybooks();
        resetdata();
    } else {
        showWarning();
    }
});
function displaybooks() {
    var box = "";
    for (var i = 0; i < booklist.length; i++) {
        box += `
      <tr class="border-bottom">
        <td class="tbodydesign p-2">${i + 1}</td>
        <td class="tbodydesign p-2">${booklist[i].bName}</td>
        <td class="tbodydesign p-2">
          <button class="btn visitbtn text-capitalize" onclick="visitSite(${i})">
            <i class="fa-solid fa-eye me-2"></i>visit
          </button>
        </td>
        <td class="tbodydesign p-2">
          <button class="btn deletebtn text-capitalize" onclick="deletebook(${i})">
            <i class="fa-solid fa-trash-can me-2"></i>delete
          </button>
        </td>
      </tr>`;
    }
    insertbook.innerHTML = box;
}

function visitSite(index) {
    var userURL = booklist[index].wURL;
    var httpsRegex = /^https?:\/\//;
    if (!httpsRegex.test(userURL)) {
        userURL = `https://${userURL}`;
    }
    window.open(userURL, "_blank");
}


function deletebook(index) {
    booklist.splice(index, 1);
    localStorage.setItem("book", JSON.stringify(booklist));
    displaybooks();
}


function resetdata() {
    bookmarkName.value = "";
    websiteURL.value = "";
    bookmarkName.classList.remove("is-valid", "is-invalid");
    websiteURL.classList.remove("is-valid", "is-invalid");
    document.getElementById("checkbook").innerHTML = `<span class="fw-bolder fs-4 ms-2" style="color: red;">*</span>`;
    document.getElementById("checkURL").innerHTML = `<span class="fw-bolder fs-4 ms-2" style="color: red;">*</span>`;
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}


function showWarning() {
    warningtab.classList.remove("d-none");
}

function closingtab() {
    warningtab.classList.add("d-none");
}
