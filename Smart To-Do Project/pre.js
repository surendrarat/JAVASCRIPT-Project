const tasks=[
  {
    id:1,text:"hello",complete:false
  },
  {
    id:2,text:"man",work:true
  },
  {
    id:3,text:"expect",IsExpect:false
  }
]

const brush=tasks.find(function(go) {
 return go.text==="man";
}) 

console.log(brush);
