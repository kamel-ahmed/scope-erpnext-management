let background = frappe.boot.theme.backgroung_image

if (background){
    document.body.style.backgroundImage =  `url(${background})`;
    document.body.style.backgroundSize = "cover"
    document.body.style.color= "black"
}else{
    document.body.style.backgroundImage = `url('https://img.freepik.com/free-vector/bubbles-blue-background_331749-689.jpg?semt=ais_hybrid&w=740&q=80')`;
    document.body.style.backgroundSize = "cover"
}