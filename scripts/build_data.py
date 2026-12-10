import pandas as pd, json, sys, zipfile, io, hashlib
from pathlib import Path
p=Path(sys.argv[1]); out=Path(__file__).resolve().parent.parent
assert hashlib.sha256(p.read_bytes()).hexdigest()=='f5385cbb54ebebf7196389109c6b0621faab0c304e3702548165e71c84aede8b', 'Archive differs from verified source'
with zipfile.ZipFile(p) as z:
    raw=z.read(next(n for n in z.namelist() if n.endswith('.xlsx')))
assert hashlib.sha256(raw).hexdigest()=='43465a06f2ccf7c8b5bd2892bc7defb52f97487934fe93b16ae4c3936424676d', 'Workbook differs from supplied source'
x=pd.read_excel(io.BytesIO(raw))
assert len(x)==541909
x['day']=(x.InvoiceDate.dt.normalize()-pd.Timestamp('2010-12-01')).dt.days
x['code']=x.StockCode.astype(str); x['inv']=x.InvoiceNo.astype(str)
x['sale']=(x.Quantity>0)&(x.UnitPrice>0)&~x.inv.str.startswith('C'); x['return']=(x.Quantity<0)&(x.UnitPrice>0)
x['gross']=(x.Quantity*x.UnitPrice).where(x.sale,0); x['refund']=(-x.Quantity*x.UnitPrice).where(x['return'],0); x['units']=x.Quantity.where(x.sale,0); x['retunits']=(-x.Quantity).where(x['return'],0)
cs=sorted(x.Country.unique()); codes=sorted(x.code.unique()); names=x.dropna(subset=['Description']).groupby('code').Description.agg(lambda s:s.value_counts().index[0]).to_dict(); x['c']=x.Country.map({a:i for i,a in enumerate(cs)}); x['p']=x.code.map({a:i for i,a in enumerate(codes)})
y=x[x.sale|x['return']]; a=y.groupby(['day','c','p'],sort=True)[['gross','refund','units','retunits']].sum().reset_index(); a[['gross','refund']]=a[['gross','refund']].round(4)
b=y.assign(customer=y.CustomerID.fillna(-1).astype(int)).groupby(['day','c','inv','customer'],sort=True).agg(gross=('gross','sum'),refund=('refund','sum'),sale=('sale','max'),ret=('return','max')).reset_index(); b[['gross','refund']]=b[['gross','refund']].round(4)
data=dict(countries=cs,products=[[c,str(names.get(c,c))] for c in codes],lines=a.values.tolist(),orders=b.values.tolist(),maxday=int(x.day.max()),raw=len(x),duplicates=int(x.iloc[:,:8].duplicated().sum()),missing=int(x.CustomerID.isna().sum()),excluded=int((~(x.sale|x['return'])).sum()))
for row in data['lines']:
 for j in [0,1,2,5,6]: row[j]=int(row[j])
for row in data['orders']:
 for j in [0,1,3,6,7]: row[j]=int(row[j])
assert len(a)==308383 and len(b)==23796
assert abs(a.gross.sum()-10666684.544)<0.001 and abs(a.refund.sum()-896812.49)<0.001
(out/'data.js').write_text('window.RETAIL_DATA='+json.dumps(data,ensure_ascii=True,separators=(',',':'))+';', encoding='utf-8')
print('Verified',len(x),'source rows;',len(a),'product groups;',len(b),'invoice groups')
