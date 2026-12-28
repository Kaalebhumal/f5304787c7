(function(root){'use strict';
function n(v){v=Number(v);return Number.isFinite(v)?Math.max(0,Math.min(v,1e9)):0;}
function round(v){return Math.round((v+Number.EPSILON)*100)/100;}
function salary(gross,pension,allowance){gross=n(gross);pension=[0,2,4,6].includes(Number(pension))?Number(pension):2;allowance=Math.min(n(allowance),700);var unemployment=round(gross*.016),pillar=round(gross*pension/100),tax=round(Math.max(0,gross-unemployment-pillar-allowance)*.22);return {gross:gross,unemployment:unemployment,pillar:pillar,tax:tax,net:round(gross-unemployment-pillar-tax),employer:round(gross*1.338)};}
function donation(amount,income,training,eligible){amount=n(amount);income=n(income);training=n(training);var cap=Math.min(1200,income*.5),used=Math.min(training,cap),deductible=eligible?Math.min(amount,Math.max(0,cap-used)):0,before=Math.max(0,income-8400-used),saving=round((before-Math.max(0,before-deductible))*.22);return {cap:cap,used:used,deductible:deductible,saving:saving,netCost:round(amount-saving),taxBefore:round(before*.22),taxAfter:round(Math.max(0,before-deductible)*.22)};}
function settlement(paid,due){var delta=round(n(paid)-n(due));return {delta:delta,label:delta>0?'Enammakse':delta<0?'Juurdemakse':'Tasakaalus'};}
function breakEven(fixed,price,cost){var margin=n(price)-n(cost);return {margin:round(margin),units:margin>0?Math.ceil(n(fixed)/margin):null};}
function inflation(money,rate,years){money=n(money);rate=Math.min(n(rate),30)/100;years=Math.min(n(years),30);return {basket:money*Math.pow(1+rate,years),power:money/Math.pow(1+rate,years)};}
root.AcademyModels={salary:salary,donation:donation,settlement:settlement,breakEven:breakEven,inflation:inflation,number:n};if(typeof module!=='undefined')module.exports=root.AcademyModels;
})(typeof window!=='undefined'?window:globalThis);
