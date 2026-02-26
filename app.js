const form = document.getElementById("payrollForm");
const tbody = document.getElementById("payrollTbody");

const sumEmployees = document.getElementById("sumEmployees");
const sumGross = document.getElementById("sumGross");
const sumDed = document.getElementById("sumDed");
const sumNet = document.getElementById("sumNet");

const clearAllBtn = document.getElementById("clearAllBtn");
const resetBtn = document.getElementById("resetBtn");

let payrollData = [];
let editIndex = -1;

function formatMoney(value){
  return "₱" + value.toFixed(2);
}

function updateSummary(){
  let totalGross = 0;
  let totalDed = 0;
  let totalNet = 0;

  payrollData.forEach(item=>{
    totalGross += item.gross;
    totalDed += item.taxDeduction + item.other;
    totalNet += item.net;
  });

  sumEmployees.textContent = payrollData.length;
  sumGross.textContent = formatMoney(totalGross);
  sumDed.textContent = formatMoney(totalDed);
  sumNet.textContent = formatMoney(totalNet);
}

function renderTable(){
  tbody.innerHTML = "";

  payrollData.forEach((item,index)=>{
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${index+1}</td>
      <td>${item.name}</td>
      <td>${item.hours}</td>
      <td>${formatMoney(item.rate)}</td>
      <td>${formatMoney(item.gross)}</td>
      <td>${formatMoney(item.taxDeduction)}</td>
      <td>${formatMoney(item.other)}</td>
      <td>${formatMoney(item.net)}</td>
      <td>
        <button onclick="editRow(${index})">Edit</button>
        <button onclick="deleteRow(${index})" style="background:#e74c3c;color:white;">Delete</button>
      </td>
    `;

    tbody.appendChild(row);
  });

  updateSummary();
}

form.addEventListener("submit",function(e){
  e.preventDefault();

  const name = document.getElementById("empName").value;
  const hours = parseFloat(document.getElementById("hours").value);
  const rate = parseFloat(document.getElementById("rate").value);
  const tax = parseFloat(document.getElementById("tax").value);
  const other = parseFloat(document.getElementById("otherDed").value);

  const gross = hours * rate;
  const taxDeduction = gross * (tax/100);
  const net = gross - taxDeduction - other;

  const payroll = { name, hours, rate, gross, taxDeduction, other, net };

  if(editIndex === -1){
    payrollData.push(payroll);
  } else {
    payrollData[editIndex] = payroll;
    editIndex = -1;
  }

  form.reset();
  renderTable();
});

function deleteRow(index){
  payrollData.splice(index,1);
  renderTable();
}

function editRow(index){
  const item = payrollData[index];

  document.getElementById("empName").value = item.name;
  document.getElementById("hours").value = item.hours;
  document.getElementById("rate").value = item.rate;
  document.getElementById("tax").value = (item.taxDeduction/item.gross)*100;
  document.getElementById("otherDed").value = item.other;

  editIndex = index;
}

clearAllBtn.addEventListener("click",()=>{
  payrollData = [];
  renderTable();
});

resetBtn.addEventListener("click",()=>{
  form.reset();
  editIndex = -1;
});