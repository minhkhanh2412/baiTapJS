
// ------------bai1--------------------------
let TinhLuong=function (){
const luongNgay=100000 ;
let soNgayLam = document.querySelector("#so-ngay-lam").value *1;

let tongLuong= soNgayLam * luongNgay;

document.querySelector("#ket-qua").innerText = `Lương cho ${soNgayLam} ngày là : ${tongLuong.toLocaleString()}`;

}

// --------------------------------------------

// --------------bai2--------------------------

let TinhTB= function(){
    let so1=document.querySelector('#so1').value*1;
    let so2=document.querySelector('#so2').value*1;
    let so3=document.querySelector('#so3').value*1;
    let so4=document.querySelector('#so4').value*1;
    let so5=document.querySelector('#so5').value*1;

    let tinhTB= (so1+so2+so3+so4+so5)/5;

    document.querySelector('#ketqua').innerText =`Giá Trị TB của 5 số là : ${tinhTB}`
}
// ----------------------------------------------

// --------------bai3--------------------------

let DoiTien = function(){
    const donvi= 23500;
    let tienUSD = document.querySelector('#TienUSD').value*1;

    let doiTien = tienUSD * donvi;

    document.querySelector('#kqDoiTien').innerText = `${tienUSD} USD = ${doiTien.toLocaleString()} VND `
}

// -----------------------------------------------------
// -----------------------bai4---------------------------
let Tinh = function(){
    let chieuDai = document.querySelector('#chieu-dai').value*1;
    let chieuRong = document.querySelector('#chieu-rong').value*1;

    let dienTich = chieuDai*chieuRong;
    let chuVi= (chieuDai+chieuRong)*2;

    document.querySelector('#kqDTvaCV').innerText= `Diện tích = ${dienTich}, Chu vi =${chuVi}`;
}


// -----------------------------------------------------------

// ---------------------------bai5----------------------------

let TinhTongKySo =function(){
     let so = document.querySelector('#nhap-so').value*1;
     let hangDonVi = so%10  ;
     let hangChuc =parseInt( so/10);
     tinhTong2so = hangChuc+hangDonVi;
     document.querySelector('#kqKySo').innerText = `Tổng = ${tinhTong2so}`;

}