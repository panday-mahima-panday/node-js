const sumrequest=(req,res)=>{
  console.log(" in sum request Handler",req.url);
  const body=[];
  req.on('data',(chunk)=>{
    console.log(chunk);
    body.push(chunk);
  });
  req.on('end',()=>{
      const fullbody=Buffer.concat(body).toString(); 
     console.log(fullbody);
     const params=new URLSearchParams(fullbody);
     const bodyobject=Object.fromEntries(params);
     const result =Number(bodyobject.num1)+ Number(bodyobject.num2);
     console.log(result);
  });

  }



exports.sumrequest=sumrequest;