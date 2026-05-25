function change(wrapper){
                        // if(button.clicked){
                            // let train1=button.parentElement;
                            let train = wrapper.querySelector("p").innerText.trim();
                            let completelist=document.getElementById("completed");
                            let item=document.createElement("h2");
                            item.className="completed-task fade-in";
                            item.textContent=train;
                            item.style.fontFamily = "'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif";
                            completelist.appendChild(item);
                            wrapper.style.display = "none";
                    }
            function addtask(button){
                let task=document.createElement("input");
                task.type="text";
                task.className="textbox";
                let completelist=document.getElementById("completed1");
                task.addEventListener("keypress",function(event){
                    if(event.key==="Enter"){
                        let item=document.createElement("p");
                        let item1=document.createElement("p");
                        let ibutton=document.createElement("button");
                        let wrapper=document.createElement("div");
                        let time=document.createElement("span");
                        let date=document.createElement("span");
                        wrapper.className="pending_tasks";
                        // wrapper.style.display="flex";
                        // wrapper.style.alignItems="center";
                        // wrapper.style.gap="10px";
                        // wrapper.style.justifyContent="space-between"; 

                        ibutton.style.backgroundImage="url('https://th.bing.com/th/id/OIP.18sGhmBfZw001bQE4dS1fgHaHa?w=180&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3')";
                        ibutton.style.backgroundSize="cover";
                        ibutton.style.backgroundPosition="center";
                        ibutton.style.width="20px";
                        ibutton.style.height= "20px";
                        ibutton.style.cursor="pointer";
                        // ibutton.onclick = (event) => change(wrapper);
                            
                        item.textContent=task.value;
                        item.style.fontFamily = "'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif";
                        item1.style.fontFamily = "'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif";
                        item.style.fontSize="25px";
                        item1.style.fontSize="25px";
                        let now=new Date();

                        time.textContent=" (Created at - "+now.toLocaleString()+")";                    
                        time.style.fontSize="25px";
                        wrapper.style.display="flex";
                        wrapper.style.alignItems="center";
                        wrapper.style.gap="1px";
                        // item1.textContent=" (created At :";
                        // item1.style.fontFamily
                        wrapper.appendChild(item);
                        // wrapper.appendChild(item1);
                        wrapper.appendChild(time);
                        wrapper.appendChild(ibutton);
                        // wrapper.appendChild(now);
                        completelist.appendChild(wrapper);
                        // tra.style.display = "none";
                        ibutton.onclick = (event) => change(wrapper);
                        task.remove();
                    }
                });
                button.insertAdjacentElement("afterend",task);
                task.focus();
            }