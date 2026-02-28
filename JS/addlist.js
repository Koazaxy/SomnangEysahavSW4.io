function addSubject() {
  // alert("23")
  var subject = document.getElementById("subject").value;
  var listsubject = document.getElementById("subject");

  if (subject == "") {
    alert("Please Enter Your Subject!");
    return;
  } else {
    ///validation duplicate value
    if (isDplicate(subject)) {
      alert("The value subjecr has already exist!");
      listsubject.focus();
      listsubject.value = "";
      return;
    }

    var li = document.createElement("li");
    li.className = "list-item";
    var span = document.createElement("span");
    span.textContent = subject;
    var editBtn = document.createElement("button");
    var deleteBbt = document.createElement("button");
    editBtn.textContent = "EDIT";
    deleteBbt.textContent = "DELETE";
    editBtn.onclick = function () {
      var newSubject = prompt("Edit subject: ", span.textContent);
      if (newSubject != null && newSubject != "") {
        span.textContent = newSubject;
      }
    };
    deleteBbt.onclick = function () {
      if (confirm("Are you sure do you want to delete this subject?"))
        li.remove();
    };
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBbt);
    document.getElementById("listsubject").appendChild(li);
    document.getElementById("subject").value = "";
  }
}
//ceate function check duplicate value

function isDplicate(subject) {
  var list = document.getElementById("listsubject");
  var items = list.getElementsByTagName("li");

  for (var i = 0; i < items.length; i++) {
    var spanText = items[i].getElementsByTagName("span")[0].textContent;
    if (spanText.toLowerCase() === subject.toLowerCase().trim()) {
      return true;
    }
  }
  return false;
}
