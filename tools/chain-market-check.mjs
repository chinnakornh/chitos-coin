import {mkdir,writeFile} from 'node:fs/promises';
const token='0x5ab5c557c2eb29fc1c3642b31345049f0dc31208',pair='0x7b3d06bf0fc7ea745403af067fcd61dd346272a1',locker='0x407993575c91ce7643a4d4ccac9a98c36ee1bbe',safe='0x41c889c86e3030c112cf21d9ecb3846166fe094f',wbnb='0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c';
const hash='0x937d56c9a361064a3729d70937ad9912e26d0a769bb061813ae517fb4a671e6f';
const out={timestamp:new Date().toISOString(),rpc:{},market:{}};
async function json(url,options={}){const r=await fetch(url,{...options,signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('HTTP '+r.status);return r.json();}
async function rpc(method,params=[]){const r=await json('https://bsc-dataseed.bnbchain.org',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});if(r.error||r.result==null)throw Error(JSON.stringify(r.error??'missing result'));return r.result;}
const word=a=>a.slice(2).padStart(64,'0');
const addr=x=>'0x'+x.slice(-40).toLowerCase();
const integer=x=>BigInt(x).toString();
try{const chain=await rpc('eth_chainId');if(BigInt(chain)!==56n)throw Error('Wrong chain');const block=await rpc('eth_blockNumber');out.rpc={chainId:56,block:integer(block)};
const call=(to,data)=>rpc('eth_call',[{to,data},block]);
const checks={tokenSupply:async()=>integer(await call(token,'0x18160ddd')),lpSupply:async()=>integer(await call(pair,'0x18160ddd')),lockedBalance:async()=>integer(await call(pair,'0x70a08231'+word(locker))),safeBalance:async()=>integer(await call(pair,'0x70a08231'+word(safe))),token0:async()=>addr(await call(pair,'0x0dfe1681')),token1:async()=>addr(await call(pair,'0xd21220a7')),reserves:async()=>{const x=await call(pair,'0x0902f1ac');return [integer('0x'+x.slice(2,66)),integer('0x'+x.slice(66,130))]},receipt:async()=>{const r=await rpc('eth_getTransactionReceipt',[hash]);const logs=r.logs.filter(l=>l.address.toLowerCase()===pair&&l.topics[0]==='0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef'&&l.topics.length===3&&addr(l.topics[1])===safe&&addr(l.topics[2])===locker);return {success:r.status==='0x1',block:integer(r.blockNumber),matchingTransfers:logs.map(l=>integer(l.data))}}};
for(const [k,f] of Object.entries(checks)){try{out.rpc[k]=await f()}catch(e){out.rpc[k]={error:String(e)}}}
out.rpc.pairMatches=[out.rpc.token0,out.rpc.token1].sort().join(',')===[token,wbnb].sort().join(',');
if(typeof out.rpc.lpSupply==='string'&&typeof out.rpc.lockedBalance==='string'&&BigInt(out.rpc.lpSupply)>0n)out.rpc.lockerSharePercent=Number(BigInt(out.rpc.lockedBalance)*1000000n/BigInt(out.rpc.lpSupply))/10000;
}catch(e){out.rpc.error=String(e)}
try{const r=await json('https://api.dexscreener.com/latest/dex/pairs/bsc/'+pair);const p=r.pairs?.find(p=>p.chainId==='bsc'&&p.pairAddress.toLowerCase()===pair);if(!p)throw Error('Pair not returned');out.market={pairAddress:p.pairAddress,priceUsd:p.priceUsd,liquidity:p.liquidity,volume:p.volume,txns:p.txns,fdv:p.fdv,marketCap:p.marketCap};}catch(e){out.market.error=String(e)}
await mkdir('reports',{recursive:true});await writeFile('reports/chain-market.json',JSON.stringify(out,null,2));console.log(JSON.stringify(out,null,2));
