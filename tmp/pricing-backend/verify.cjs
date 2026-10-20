const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const routes={}; const votes=new Map();let campaign=null;
class Schema { index() {} } Schema.Types={ObjectId:String};
const Vote={init:async()=>{},findOne:async f=>votes.get(String(f.userId)),updateOne:async(f,u)=>{if(!votes.has(String(f.userId)))votes.set(String(f.userId),u.$setOnInsert);},aggregate:async()=>[...votes.values()].reduce((r,v)=>{const row=r.find(x=>x._id===v.price);if(row)row.count++;else r.push({_id:v.price,count:1});return r;},[])};
const Campaign={findById:async()=>campaign,findOneAndUpdate:async(f,u)=>campaign ||= u.$setOnInsert};
const auth=()=>{};auth.requireAdmin=()=>{};
const sandbox={module:{exports:{}},require:n=>n==='express'?{Router:()=>({get:(p,...h)=>routes['GET '+p]=h,post:(p,...h)=>routes['POST '+p]=h})}:n==='../models/User'?{updateOne:async()=>{}}:n==='mongoose'?{Schema,models:{PricingVote:Vote,PricingCampaign:Campaign}}:auth};
vm.runInNewContext(fs.readFileSync('Z:/resume-builder-backend/src/routes/pricingVoteRoutes.js','utf8'),sandbox);
async function call(method,path,body={},user='u1'){let status=200,result;const res={status(n){status=n;return this},json(x){result=x;return this}};const handlers=routes[method+' '+path];await handlers.at(-1)({body,user:{_id:user}},res,e=>{throw e});return {status,result};}
(async()=>{
assert.equal(routes['GET /admin/pricing-votes'][1],auth.requireAdmin);
assert.equal((await call('POST','/pricing-votes',{campaignId:'launch-pricing-2026',price:299})).status,400);
for(const [user,price] of [['u1',199],['u1',599],['u2',399],['u3',599]])assert.equal((await call('POST','/pricing-votes',{campaignId:'launch-pricing-2026',price},user)).status,200);
assert.equal(votes.size,3);assert.equal(votes.get('u1').price,199);
assert.equal((await call('GET','/pricing-votes/status')).result.hasVoted,true);
const counts=(await call('GET','/admin/pricing-votes')).result.counts;assert.equal(counts[199],1);assert.equal(counts[399],1);assert.equal(counts[599],1);
campaign.endsAt=new Date(0);assert.equal((await call('POST','/pricing-votes',{campaignId:'launch-pricing-2026',price:199},'u4')).result.closed,true);assert.equal(votes.size,3);
console.log('PASS: choice validation, one vote per account, unchanged repeat vote, status, totals, admin middleware and campaign expiry');
})().catch(e=>{console.error(e);process.exitCode=1});
