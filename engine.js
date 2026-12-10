'use strict';
function createEngine(D){
 const base=Date.UTC(2010,11,1),iso=d=>new Date(base+d*86400000).toISOString().slice(0,10);
 function sum(map,key,g,r,u=0){let z=map.get(key);if(!z)map.set(key,z=[0,0,0]);z[0]+=g;z[1]+=r;z[2]+=u}
 const scopeCache=new Map();let monthKeys,lineIndex,orderIndex;
function indexRows(rows){const by=Array.from({length:D.countries.length},()=>[]);for(const row of rows)by[row[1]].push(row);return by}
function prepareIndex(){if(monthKeys)return;monthKeys=Array.from({length:D.maxday+1},(_,d)=>iso(d).slice(0,7));lineIndex=indexRows(D.lines);orderIndex=indexRows(D.orders)}
function lower(rows,d){let l=0,h=rows.length;while(l<h){const m=(l+h)>>>1;if(rows[m][0]<d)l=m+1;else h=m}return l}
function calculate(lo,hi,c){if(!Number.isInteger(lo)||!Number.isInteger(hi)||lo<0||hi>D.maxday||lo>hi||!Number.isInteger(c)||c<-1||c>=D.countries.length)return null;const key=lo+":"+hi+":"+c;if(scopeCache.has(key)){const hit=scopeCache.get(key);scopeCache.delete(key);scopeCache.set(key,hit);return hit}prepareIndex();let gross=0,refund=0,units=0,products=new Map,countries=new Map,months=new Map,customers=new Map,orders=new Set,returns=new Set,unknown=0;const lines=c===-1?D.lines:lineIndex[c];for(let j=lower(lines,lo),end=lower(lines,hi+1);j<end;j++){const [d,k,p,g,r,u]=lines[j];gross+=g;refund+=r;units+=u;sum(products,p,g,r,u);sum(countries,k,g,r,u);sum(months,monthKeys[d],g,r,u)}const rows=c===-1?D.orders:orderIndex[c];for(let j=lower(rows,lo),end=lower(rows,hi+1);j<end;j++){const [d,k,i,cust,g,r,s,t]=rows[j];if(t)returns.add(i);if(!s)continue;orders.add(i);if(cust===-1){unknown+=g;continue}let z=customers.get(cust);if(!z)customers.set(cust,z={orders:new Set,gross:0,last:d});z.orders.add(i);z.gross+=g;z.last=Math.max(z.last,d)}const result={lo,hi,c,gross,refund,units,products,countries,months,customers,orders,returns,unknown};scopeCache.set(key,result);if(scopeCache.size>6)scopeCache.delete(scopeCache.keys().next().value);return result}
 return calculate;
}
function packScope(a){if(!a)return null;return {lo:a.lo,hi:a.hi,c:a.c,gross:a.gross,refund:a.refund,units:a.units,unknown:a.unknown,products:[...a.products],countries:[...a.countries],months:[...a.months],customers:[...a.customers].map(([id,z])=>[id,z.orders.size,z.gross,z.last]),orders:a.orders.size,returns:a.returns.size}}
function unpackScope(a){if(!a)return null;return {...a,products:new Map(a.products),countries:new Map(a.countries),months:new Map(a.months),customers:new Map(a.customers.map(([id,n,gross,last])=>[id,{orders:{size:n},gross,last}])),orders:{size:a.orders},returns:{size:a.returns}}}
if(typeof module!=='undefined'&&module.exports)module.exports={createEngine,packScope,unpackScope};
