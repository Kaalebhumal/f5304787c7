(function(root) {
  'use strict';
  const M=root.AcademyModels||require('./academy-models.js');
  const cents=x=>Math.round(x*100)/100;
  const cap=(x,min=0,max=1e7)=>Math.max(min,Math.min(max,Number.isFinite(+x)?+x:min));
  function payment(principal,rate,years) {
    const r=cap(rate,0,100)/1200,n=12*Math.round(cap(years,1,30));
    return cap(principal)*(r?r/-Math.expm1(-n*Math.log1p(r)):1/n);
  }
  function home(o) {
    const cost=cap(o.cost), value=cap(o.value), equity=cap(o.equity), cash=cap(o.cash), savings=cap(o.savings),
      net=cap(o.net), other=cap(o.other), budget=cap(o.budget), rate=cap(o.rate,0,25),years=Math.round(cap(o.years,1,30)),
      stress=Math.max(6,rate), requested=Math.max(0,cost-equity-cash), collateral=.85*value,
      capacity=Math.max(0,net*.5-other), incomeCap=capacity/payment(1,stress,years),
      personalCap=budget/payment(1,stress,years), ceiling=Math.min(collateral,incomeCap,personalCap),
      loan=Math.max(0,Math.floor(Math.min(requested,ceiling)+1e-8)), gap=Math.max(0,requested-loan),
      months=gap===0?0:savings?Math.ceil(gap/savings):null,
      reason=gap===0?'ok':ceiling===personalCap?'budget':ceiling===incomeCap?'net':'value';
    return {cost,value,equity,cash,savings,net,other,budget,rate,years,requested,collateral,capacity,incomeCap,personalCap,
      stress,reason,loan,gap,months,pay:payment(loan,rate,years),stressed:payment(loan,stress,years),
      requiredNet:requested?(payment(requested,stress,years)+other)*2:0,
      interest:payment(loan,rate,years)*12*years-loan,goal:Math.max(0,cost-equity-loan),per3years:Math.ceil(gap/36)};
  }
  function orders(o) {
    const n=Math.floor(cap(o.n,0,1000)), price=cap(o.price), hours=cap(o.hours,0.5,500),
      overhead=cap(o.overhead), unit=cap(o.unit), salesTime=cap(o.salesTime), aim=cap(o.aim);
    const contribution=cents(price-unit), remainder=cents(n*contribution-overhead), time=hours*n+salesTime;
    return {n,contribution,remainder,time,perHour:time?remainder/time:null,
      need:contribution>0?Math.ceil(cents(aim+overhead)/contribution):null,
      priceNeeded:n?Math.ceil(100*(unit+(aim+overhead)/n))/100:null};
  }
  // Domestic standard-rated B2B service, VAT figures aggregated as a single monthly example.
  function company(o) {
    const gross=cap(o.gross), billed=cap(o.billed),cost=cap(o.cost),vat=o.vat!=='off',inclusive=o.vat==='incl';
    const revenue=inclusive?cents(billed/1.24):billed, outputVAT=vat?cents(inclusive?billed-revenue:revenue*.24):0;
    const receipt=cents(revenue+outputVAT), deductible=vat?cents(cost*.24):0,
      invoiceCosts=cents(cost*1.24), payableVAT=cents(outputVAT-deductible),
      payroll=M.salary(gross,Number(o.pension),cap(o.allowance,0,700)), social=cents(gross*.33),employerUI=cents(gross*.008),
      employer=cents(gross+social+employerUI), totalWageTaxes=cents(employer-payroll.net),
      profit=cents(revenue-(vat?cost:invoiceCosts)-employer), margin=revenue?profit/revenue:null,
      workingCash=cents(receipt-invoiceCosts-employer-Math.max(0,payableVAT));
    return {revenue,outputVAT,receipt,invoiceCosts,deductible,payableVAT,employer,payroll,social,employerUI,totalWageTaxes,profit,margin,workingCash};
  }
  function distribution(total,percentage) {
    total=cents(cap(total));
    const pool=cents(total*cap(percentage,0,100)/100), net=cents(pool*.78);
    return {net,tax:cents(pool-net),retained:cents(total-pool),pool};
  }
  function growth(o) {
    const principal=cap(o.start),add=cap(o.add),years=Math.round(cap(o.period,1,40)),
      annual=cap(o.returnRate,-50,40)/100, inflation=cap(o.infl,0,30)/100, points=[];
    let balance=principal;
    for(let i=0;i<=years;i++) {
      if(i)for(let k=0;k<12;k++)balance=balance*Math.pow(1+annual,1/12)+add;
      const contributions=principal+add*12*i;
      points.push({balance,contributions,real:balance/Math.pow(1+inflation,i),gain:balance-contributions});
    }
    return {...points.at(-1),points};
  }
  function bridge(o,plan,pension=2,horizon=36,service=true) {
    const h=home(plan),rate=.20+([0,2,4,6].includes(+pension)?+pension/100:0),
      price=cap(o.price),n=Math.trunc(cap(o.n,0,1000)),levy=cents(rate*price),unit=cents(price-cap(o.unit)-levy),
      inflow=cents(n*price),left=cents(n*unit-cap(o.overhead)),extra=Math.max(0,Math.ceil(h.gap/cap(horizon,1,600)-h.savings)),
      required=unit>0?Math.ceil(Math.round((extra+cap(o.overhead))*100)/Math.round(unit*100)):null,
      over=inflow*12>40000,targetOver=required!==null&&price*required*12>40000,
      combined=cents(h.savings+left),
      months=over?null:h.gap===0?0:combined<=0?null:Math.ceil(h.gap/combined);
    return {extra,unit,levy,required,inflow,left,over,targetOver,months,buyer:cents(service?price/0.78:price)};
  }
  function timedVenture(o,plan,available,service) {
    const hours=cap(o.hours,.5,500),admin=cap(o.salesTime),limit=cap(available,0,744);
    const n=Math.min(Math.trunc(cap(o.n,0,1000)),Math.max(0,Math.floor((limit-admin)/hours)));
    const time=n*hours+admin,r=bridge({...o,n},plan,o.pillar,o.target,service);
    return {n,time,possible:limit>=admin,left:r.left,over:r.over,netHour:time>0?r.left/time:null};
  }
  function rentVAT(repair,annual,years) {
    const period=Math.round(cap(years,1,10)), exempt=cents(cap(repair)*.24),
      perYear=cents(cap(annual)*.24),taxed=cents(perYear*period);
    return {period,exempt,perYear,taxed,difference:cents(taxed-exempt)};
  }
  function assetLoan(value,loan,drop,limit) {
    const now=cap(value)*(1-cap(drop,0,100)/100),debt=cap(loan);
    return {value:now,ratio:now>0?debt/now:null,remaining:now-debt,repay:Math.max(0,debt-now*cap(limit,1,100)/100)};
  }
  function globalTax(amount,percent) {
    const x=cap(amount),d=distribution(x,percent);
    return {est:d,fi:cents(x*.2),us:cents(x*.21)};
  }
  const api={payment,home,orders,bridge,timedVenture,rentVAT,company,distribution,growth,assetLoan,globalTax};
  if(typeof module!=='undefined')module.exports=api;
  root.AcademyWealthModels=api;
})(typeof window!=='undefined'?window:globalThis);
