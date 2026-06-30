let btn = document.getElementById("btn");
let notesArr = [];
console.log("first");

const handleClick = (e) => {
  let notesTitle = document.getElementById("notesTitle").value;
  let notesDes = document.getElementById("notesDes").value;

  let notesObj = {
    notesTitle,
    notesDes,
  };
  // console.log(notesObj);
  notesArr.push(notesObj);
  getAllNotes();
  // console.log(notesArr);
};
btn.addEventListener("click", handleClick);

let row = document.getElementById("row");
const getAllNotes = () => {
  row.innerHTML = "";
  // console.log(notesArr);
  notesArr?.forEach((note, index) => {
    return (row.innerHTML += ` 
      <div class="card m-1" style="width: 18rem">
      <div class="card-body">
                  <h5 class="card-title">${note.notesTitle}</h5>
                  <h6 class="card-subtitle mb-2 text-body-secondary">
                    Card subtitle
                  </h6>
                  <p class="card-text">
                   ${note.notesDes}
                  </p>
                <button class="btn btn-danger"  onclick="handleDelete(${index})">Delete Note</button>
                 
                </div>
                 </div>
                `);
  });
};
// let newArr = notesArr;
function handleDelete(e) {
  notesArr = notesArr.filter((curE, index) => {
    // console.log(curE, index, ">>>>>>>>", e);
    return index != e;
  });
  getAllNotes();
  // console.log("newArr", newArr);
}
