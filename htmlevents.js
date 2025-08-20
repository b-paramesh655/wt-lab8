function myfunction() {
    if (document.getElementById("name").value === "" || document.getElementById("email").value === "") {
        alert("Please fill out all fields.");
        return false; 
    }
    document.getElementById("name").value="";
    document.getElementById("email").value="";
    alert("Form submitted successfully!");
    return false; 
}   
function myfunction1() {
    document.getElementById("name").value="";
    document.getElementById("email").value="";
    alert("Form reset successfully!");
    return false; 
}
function myfunction3() {
    document.getElementById("head").style.color = "green";
}
function myfunction4() {
    document.getElementById("para").style.color = "pink";
}
function myfunction5() {
    document.getElementById("para1").style.color = "orange";
}
function myfunction6() {
    document.getElementById("form1").style.backgroundColor = "pink";
}