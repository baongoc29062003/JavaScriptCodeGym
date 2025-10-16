function hienThiBT (id)
{
    document.getElementById(id).style.display = 'block';
    console.log(1);
}
function exit (id){
    document.getElementById(id).style.display = 'none';

}
function tinhDiemTB() {
    let diemLy = parseFloat(document.getElementById('diemLy').value);
    let diemHoa = parseFloat(document.getElementById('diemHoa').value);
    let diemSinh = parseFloat(document.getElementById('diemSinh').value);
    let diemTB ;
    diemTB = parseFloat((diemLy + diemHoa + diemSinh) / 3);
    if (isNaN(diemTB))
    {
        document.getElementById('result').value = "Chưa nhập đủ dữ liệu";
    }
    else{
        document.getElementById('result').value = diemTB;
    }
}

function chuyenDoiND(){
    let doC = parseFloat(document.getElementById('DoC').value);
    let doF;
    if (doC === "")
    {
        doF = "Chưa nhập dữ liệu";
        document.getElementById('DoF').value = doF;
    }
    else{
        doF = doC * 1.8 + 32;
        document.getElementById('DoF').value = doF;
        console.log(doF);
    }
}

function tinhDT(){
    const PI = 3.14159;
    let banKinh = parseFloat(document.getElementById('BanKinh').value);
    let Dt;
    Dt = (banKinh * banKinh) * PI;
    document.getElementById('S').value = Dt;
}

function tinhCV(){
    const PI = 3.14159;
    let duongKinh = parseFloat(document.getElementById('DuongKinh').value);
    let CV;
    CV = duongKinh * PI;
    document.getElementById('C').value = CV;
}