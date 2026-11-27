function f(a,b){let x=0;for(const i of a){if(i.p<b){x+=i.p}}return x}
const s=[{n:"Music app",p:11.99},{n:"Gym",p:29.99},{n:"Cloud storage",p:2.99}];
console.log(f(s,15));
