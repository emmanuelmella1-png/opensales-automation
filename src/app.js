const $ = id => document.getElementById(id);
const itemBody = $("items");
let rows = [];

const today = new Date();
$("date").value = new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);

function money(value) {
  const currency = $("currency").value;
  return new Intl.NumberFormat("es-CL",{style:"currency",currency,maximumFractionDigits:currency==="CLP"?0:2}).format(Number.isFinite(value)?value:0);
}
function addItem(data={description:"",quantity:1,price:0,discount:0}) {
  const id = crypto.randomUUID();
  rows.push({id,...data});
  render();
}
function render() {
  itemBody.innerHTML = "";
  if (!rows.length) itemBody.innerHTML = '<tr><td colspan="6" class="empty">Agrega el primer producto o servicio.</td></tr>';
  rows.forEach(row => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td><input aria-label="Descripción" data-field="description"></td>
      <td><input aria-label="Cantidad" data-field="quantity" type="number" min="0" step="any"></td>
      <td><input aria-label="Precio unitario" data-field="price" type="number" min="0" step="any"></td>
      <td><input aria-label="Descuento porcentual" data-field="discount" type="number" min="0" max="100" step="any"></td>
      <td class="line-total"></td><td><button class="remove" aria-label="Eliminar ítem">×</button></td>`;
    tr.querySelectorAll("[data-field]").forEach(input => {
      const key=input.dataset.field; input.value=row[key];
      input.addEventListener("input",()=>{row[key]=key==="description"?input.value:Math.max(0,Number(input.value)||0);calculate();});
    });
    tr.querySelector(".remove").addEventListener("click",()=>{rows=rows.filter(x=>x.id!==row.id);render();});
    itemBody.appendChild(tr);
    tr.querySelector(".line-total").textContent=money(lineTotal(row));
  });
  calculate();
}
function lineTotal(r){return (Number(r.quantity)||0)*(Number(r.price)||0)*(1-(Math.min(100,Number(r.discount)||0)/100));}
function calculate(){
  const gross=rows.reduce((s,r)=>s+(Number(r.quantity)||0)*(Number(r.price)||0),0);
  const lineDiscount=gross-rows.reduce((s,r)=>s+lineTotal(r),0);
  const globalPct=Math.min(100,Math.max(0,Number($("globalDiscount").value)||0));
  const globalValue=(gross-lineDiscount)*globalPct/100;
  const subtotal=gross-lineDiscount-globalValue;
  const tax=subtotal*Math.max(0,Number($("taxRate").value)||0)/100;
  $("subtotal").textContent=money(gross);
  $("discountTotal").textContent=money(lineDiscount+globalValue);
  $("taxTotal").textContent=money(tax);
  $("grandTotal").textContent=money(subtotal+tax);
  document.querySelectorAll("#items tr").forEach((tr,i)=>{if(rows[i])tr.querySelector(".line-total").textContent=money(lineTotal(rows[i]));});
}
function payload(){
  return {seller:$("seller").value,sellerId:$("sellerId").value,customer:$("customer").value,email:$("email").value,quoteNumber:$("quoteNumber").value,date:$("date").value,validity:$("validity").value,currency:$("currency").value,globalDiscount:$("globalDiscount").value,taxRate:$("taxRate").value,terms:$("terms").value,notes:$("notes").value,rows};
}
function load(data){
  ["seller","sellerId","customer","email","quoteNumber","date","validity","currency","globalDiscount","taxRate","terms","notes"].forEach(k=>{if(data[k]!==undefined)$(k).value=data[k];});
  rows=Array.isArray(data.rows)?data.rows:[];
  render();
}
$("addItem").addEventListener("click",()=>addItem());
$("newQuote").addEventListener("click",()=>{if(confirm("¿Crear una cotización nueva? Los cambios no guardados se perderán.")){load({quoteNumber:"COT-"+String(Date.now()).slice(-6),date:$("date").value,validity:15,currency:"CLP",globalDiscount:0,taxRate:19,rows:[]});}});
["globalDiscount","taxRate","currency"].forEach(id=>$(id).addEventListener("input",calculate));
$("save").addEventListener("click",()=>{localStorage.setItem("opensales-current",JSON.stringify(payload()));alert("Cotización guardada en este dispositivo.");});
$("print").addEventListener("click",()=>window.print());
$("exportCsv").addEventListener("click",()=>{
  const p=payload(), csv=[["Descripción","Cantidad","Precio unitario","Descuento %","Total"],...rows.map(r=>[r.description,r.quantity,r.price,r.discount,lineTotal(r)])];
  const content=csv.map(line=>line.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(";")).join("\n");
  const blob=new Blob(["\uFEFF"+content],{type:"text/csv;charset=utf-8"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=(p.quoteNumber||"cotizacion")+".csv";a.click();URL.revokeObjectURL(a.href);
});
try {const saved=localStorage.getItem("opensales-current");if(saved)load(JSON.parse(saved));else addItem();} catch {addItem();}
