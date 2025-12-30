document.querySelectorAll(".skills5 .skill4").forEach((node)=>{
  const name = node.getAttribute("data-skill-name");
  const percentage = node.getAttribute("data-skill-percentage");
  const color = node.getAttribute("data-skill-color");
  const style = `background:${color};width:${percentage}%`;


  node.innerHTML=`
  <div class="name">
    <div class="label">${name}</div>
    <div class="percentage">${percentage}</div>
    </div>
    <div class="bar">
     <div class="progress" style="${style}"></div>
    </div>
  `;
})