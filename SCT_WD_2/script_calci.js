let symbol="";
            let current="";
            let first="";
        function touch(value) {
          let panel=document.getElementById("panel");
          if(!isNaN(value) || value==="."){
            current+=value;
            panel.innerText+=value;
            panel.innerText+=" ";
          }
          else if(value==="AC"){
            current="";
            first="";
            symbol="";
            panel.innerText="";
          }
          else if(value==="C"){
            current=Math.floor(current/10);
            panel.innerText=current;
          }
          else if(value==="+" || value==="-" || value==="X" || value==="/" || value==="%"){
            if(value=="X"){
              symbol="*";
            }
            else{
              symbol=value;
            }
            first=current;
            current="";
            panel.innerText+=value;
          }
          else if(value === "="){

            if(first!=="" && current!=="" && symbol!==""){
            let num=eval(first+symbol+current);
            // him1.value.style.fontsize="20px";
            let him=document.getElementById("serve");
            let him1=document.createElement("p");
            him1.style.color="darkblue";
            him1.innerText=`${first}${symbol}${current}=${num}`;
            him.appendChild(him1);
            // him1.appendChild(num);
            // alert(num);
            current=num;
            first="";
            symbol="";
            panel.innerText=num;
            }
          }
            
          }
          function openpanel(){
            document.getElementById("sidePanel").style.width="300px";
          }
          function closepanel(){
            document.getElementById("sidePanel").style.width="0px";
          }