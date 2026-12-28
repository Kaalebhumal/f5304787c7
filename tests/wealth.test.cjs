const test=require('node:test'),assert=require('node:assert/strict');
const W=require('../wealth-models'),M=require('../academy-models'),D=require('../academy-data'),P=require('../practice-data');
const vm=require('node:vm'),fs=require('node:fs');
const sandbox={AcademyData:D};
vm.runInNewContext(fs.readFileSync(require.resolve('../wealth-content.js'),'utf8'),{window:sandbox});
const C=sandbox.WealthContent;
const eq=(a,b)=>assert.ok(Math.abs(a-b)<.00001,`${a} != ${b}`);
const house={cost:240000,value:230000,cash:14000,equity:0,savings:600,net:3000,other:100,budget:1200,rate:4,years:30};
test('Annuity reconciles final principal including zero interest',()=>{
 for(const rate of [0,.5,4,6,9.5]){const pay=W.payment(160000,rate,30);let balance=160000;for(let i=0;i<360;i++)balance=balance*(1+rate/1200)-pay;eq(balance,0);}
});
test('Home example: price, valuation, own funds, duration and stress',()=>{
 const r=W.home(house);assert.equal(r.loan,195500);assert.equal(r.stress,6);assert.equal(r.gap,30500);assert.equal(r.months,51);assert.equal(r.reason,'value');
 assert.equal(W.home({...house,savings:850}).months,36);assert.equal(W.home({...house,savings:1100}).months,28);
 assert.equal(W.home({...house,equity:15000}).gap,15500);assert.equal(W.home({...house,savings:0}).months,null);
 assert.equal(W.home({...house,equity:240000,savings:0}).months,0);assert.equal(W.home({...house,cash:250000}).loan,0);
});
test('Lower of three constraints governs and stress uses higher rate',()=>{
 for(const rate of [0,4,6,8.5])for(const net of [100,2200,3500,10000])for(const budget of [0,500,1300,2000]){
 const a=W.home({...house,net,budget,rate});assert.ok(a.stressed<=Math.min(budget,Math.max(0,net*.5-100))+.00001);assert.ok(a.loan<=195500);assert.equal(a.stress,Math.max(6,rate));eq(a.gap+a.loan+a.cash+a.equity,240000);}
 assert.equal(W.home({...house,net:1000}).reason,'net');assert.equal(W.home({...house,budget:200}).reason,'budget');
});
test('Unit economics includes sales time, zero-volume and negative margins',()=>{
 const a=W.orders({n:4,price:150,unit:15,overhead:45,hours:3,salesTime:10,aim:700});assert.equal(a.remainder,495);eq(a.perHour,22.5);assert.equal(a.need,6);eq(a.priceNeeded,201.25);
 const b=W.orders({n:0,price:150,unit:180,overhead:10,hours:1,salesTime:0,aim:10});assert.equal(b.need,null);assert.equal(b.perHour,null);assert.equal(b.priceNeeded,null);
});
test('VAT, payroll and funds reconcile on inclusive, exclusive and exempt-from-registration examples',()=>{
 const o={gross:1600,pension:2,allowance:700,cost:600};
 for(const vat of ['excl','incl','off'])for(const billed of [0,1240,5099,4000]){
 const v=W.company({...o,vat,billed});eq(v.receipt-v.invoiceCosts-v.payableVAT-v.totalWageTaxes-v.payroll.net,v.profit);eq(v.profit-v.workingCash,Math.max(0,-v.payableVAT));}
 const x=W.company({...o,vat:'excl',billed:4000});eq(x.profit,1259.20);eq(x.payableVAT,816);eq(x.employer,2140.80);
 const b=W.company({...o,vat:'incl',billed:1240});eq(b.revenue,1000);eq(b.outputVAT,240);
});
test('Dividend is 78% of all-in pool, no double taxation in comparison',()=>{
 for(let x=0;x<=100;x++){const d=W.distribution(10000,x);eq(d.retained+d.net+d.tax,10000);eq(d.net*22/78,d.tax);}
 const a=W.globalTax(10000,0);assert.equal(a.est.tax,0);assert.equal(a.fi,2000);assert.equal(a.us,2100);assert.equal(W.globalTax(10000,100).est.tax,2200);
});
test('Growth, deposits at month end, inflation, shock and forced repayment',()=>{
 const r=W.growth({start:1000,add:0,period:2,returnRate:5,infl:5});eq(r.balance,1102.5);eq(r.real,1000);
 eq(W.growth({start:100,add:10,period:1,returnRate:0,infl:0}).balance,220);
 eq(W.growth({start:1000,add:0,period:1,returnRate:-30,infl:0}).balance,700);
 eq(W.assetLoan(10000,4000,30,50).repay,500);eq(W.assetLoan(10000,4000,100,50).repay,4000);
});
test('Five returns cover refunds, shortfall and ineligible recipient',()=>{
 assert.deepEqual(P.taxpayers.map(t=>P.tax(t).after),[22,-10,11,0,11]);
 for(const t of P.taxpayers)assert.equal(t.options.filter(x=>x===P.tax(t).after).length,1);
});
test('Every exercise links to its sources and any relevant lesson',()=>{
 assert.equal(C.route.length,9);assert.equal(C.exam.length,10);
 for(const [id,,,group,keys] of C.route){for(const k of keys.split(' '))assert.ok(D.sources[k].url.startsWith('https://'),k);let a=C.checks[id];assert.ok(a[1][a[2]]);}
 for(const [k,q,answers,index,why] of C.exam){assert.ok(C.checks[k]);assert.ok(answers[index]);assert.ok(why.length>45);}
 for(const l of D.lessons)assert.ok(P.warmups[l.id]);
});
test('All concert rounds have winning and losing combinations and campaigns reconcile',()=>{
 for(let i=0;i<3;i++){const rows=P.options(i);assert.ok(rows.filter(x=>x.goal).length>1);assert.ok(rows.some(x=>x.profit<0));for(const row of rows){assert.ok(row.seats>=0&&row.seats<=60);eq(row.profit,row.turnover-row.costs);}}
 assert.deepEqual(P.campaigns.map(c=>P.campaign(c).map(p=>p.value)),[[30,36],[78,60],[5,8],[48,50]]);
});
test('Monthly side income is net of account tax and costs, limited to eligible examples',()=>{
const v={n:4,price:150,unit:15,overhead:45};let r=W.bridge(v,house,2,36,true);
eq(r.left,363);eq(r.levy,33);eq(r.extra,248);eq(r.buyer,192.31);eq(r.months,32);eq(r.required,3);
r=W.bridge({...v,n:30},house,2,36,false);assert.equal(r.over,true);assert.equal(r.months,null);eq(r.buyer,150);
assert.equal(W.bridge({...v,unit:200},house).required,null);
});
test('Time cap removes sales after fixed admin hours, cannot create extra demand',()=>{
 const o={n:4,price:150,overhead:45,unit:15,hours:3,salesTime:10,pillar:2,target:36};
 const a=W.timedVenture(o,house,20,true);eq(a.n,3);eq(a.time,19);eq(a.left,261);eq(a.netHour,261/19);
 eq(W.timedVenture(o,house,50,true).n,4);eq(W.timedVenture(o,house,10,true).left,-45);
 assert.equal(W.timedVenture(o,house,8,true).possible,false);
});
test('One-time repair and annual rent can reverse comparative VAT burden',()=>{
 eq(W.rentVAT(10000,6000,1).difference,-960);eq(W.rentVAT(10000,6000,5).difference,4800);
 eq(W.rentVAT(10000,2000,5).difference,0);eq(W.rentVAT(0,0,1).difference,0);
});
